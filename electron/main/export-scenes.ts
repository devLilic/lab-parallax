import fs from 'node:fs/promises'
import path from 'node:path'
import { app, BrowserWindow } from 'electron'
import { bundle } from '@remotion/bundler'
import { renderMedia, selectComposition } from '@remotion/renderer'
import type { EditableProject } from '../../src/domains/scene'
import {
  buildExportJobs,
  buildRemotionRenderPayload,
  type ExportJob,
} from '../../src/domains/export'

export type ExportJobUpdate = ExportJob

function toOutputDirectory(): string {
  return path.join(app.getPath('videos'), 'lab-parallax-exports')
}

async function ensureOutputDirectory(): Promise<string> {
  const outputDirectory = toOutputDirectory()
  await fs.mkdir(outputDirectory, { recursive: true })
  return outputDirectory
}

function getRemotionEntryPoint(): string {
  return path.resolve(process.cwd(), 'src/remotion/index.tsx')
}

function emitJobUpdate(win: BrowserWindow | null, job: ExportJobUpdate) {
  win?.webContents.send('lab:export-job-status', job)
}

export async function exportSelectedScenes(options: {
  project: EditableProject
  selectedSceneIds: string[]
  win: BrowserWindow | null
}): Promise<ExportJob[]> {
  const outputDirectory = await ensureOutputDirectory()
  const jobs = buildExportJobs(options.project, {
    selectedSceneIds: options.selectedSceneIds,
    outputDirectory: outputDirectory.replaceAll('\\', '/'),
  })

  for (const job of jobs) {
    emitJobUpdate(options.win, job)
  }

  if (!jobs.length) {
    return jobs
  }

  const serveUrl = await bundle({
    entryPoint: getRemotionEntryPoint(),
    onProgress: () => undefined,
  })

  const sceneById = new Map(options.project.scenes.map((scene) => [scene.id, scene]))
  const completedJobs: ExportJob[] = []

  for (const job of jobs) {
    const runningJob: ExportJob = {
      ...job,
      status: 'running',
    }
    emitJobUpdate(options.win, runningJob)

    const scene = sceneById.get(job.sceneId)

    if (!scene) {
      const failedJob: ExportJob = {
        ...job,
        status: 'failed',
        errorMessage: 'Scene not found for export.',
      }
      emitJobUpdate(options.win, failedJob)
      completedJobs.push(failedJob)
      continue
    }

    try {
      const payload = buildRemotionRenderPayload(scene, {
        compositionId: 'ParallaxScene',
        fps: 30,
        durationFrames: 150,
        width: 1920,
        height: 1080,
      })

      const composition = await selectComposition({
        serveUrl,
        id: payload.compositionId,
        inputProps: payload.inputProps,
      })

      await renderMedia({
        serveUrl,
        composition,
        codec: 'h264',
        outputLocation: job.outputPath,
        inputProps: payload.inputProps,
        overwrite: true,
        onProgress: () => undefined,
      })

      const completedJob: ExportJob = {
        ...job,
        status: 'completed',
      }
      emitJobUpdate(options.win, completedJob)
      completedJobs.push(completedJob)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown export error.'
      const failedJob: ExportJob = {
        ...job,
        status: 'failed',
        errorMessage: message,
      }
      emitJobUpdate(options.win, failedJob)
      completedJobs.push(failedJob)
    }
  }

  return completedJobs
}
