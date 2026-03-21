import fs from 'node:fs/promises';
import path from 'node:path';
import { app } from 'electron';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { buildExportJobs, buildRemotionRenderPayload, } from '../../src/domains/export';
function toOutputDirectory() {
    return path.join(app.getPath('videos'), 'lab-parallax-exports');
}
async function ensureOutputDirectory() {
    const outputDirectory = toOutputDirectory();
    await fs.mkdir(outputDirectory, { recursive: true });
    return outputDirectory;
}
function getRemotionEntryPoint() {
    return path.resolve(process.cwd(), 'src/remotion/index.tsx');
}
function emitJobUpdate(win, job) {
    win?.webContents.send('lab:export-job-status', job);
}
export async function exportSelectedScenes(options) {
    const outputDirectory = await ensureOutputDirectory();
    const jobs = buildExportJobs(options.project, {
        selectedSceneIds: options.selectedSceneIds,
        outputDirectory: outputDirectory.replaceAll('\\', '/'),
    });
    for (const job of jobs) {
        emitJobUpdate(options.win, job);
    }
    if (!jobs.length) {
        return jobs;
    }
    const serveUrl = await bundle({
        entryPoint: getRemotionEntryPoint(),
        onProgress: () => undefined,
    });
    const sceneById = new Map(options.project.scenes.map((scene) => [scene.id, scene]));
    const completedJobs = [];
    for (const job of jobs) {
        const runningJob = {
            ...job,
            status: 'running',
        };
        emitJobUpdate(options.win, runningJob);
        const scene = sceneById.get(job.sceneId);
        if (!scene) {
            const failedJob = {
                ...job,
                status: 'failed',
                errorMessage: 'Scene not found for export.',
            };
            emitJobUpdate(options.win, failedJob);
            completedJobs.push(failedJob);
            continue;
        }
        try {
            const payload = buildRemotionRenderPayload(scene, {
                compositionId: 'ParallaxScene',
                fps: 30,
                durationFrames: 150,
                width: 1920,
                height: 1080,
            });
            const composition = await selectComposition({
                serveUrl,
                id: payload.compositionId,
                inputProps: payload.inputProps,
            });
            await renderMedia({
                serveUrl,
                composition,
                codec: 'h264',
                outputLocation: job.outputPath,
                inputProps: payload.inputProps,
                overwrite: true,
                onProgress: () => undefined,
            });
            const completedJob = {
                ...job,
                status: 'completed',
            };
            emitJobUpdate(options.win, completedJob);
            completedJobs.push(completedJob);
        }
        catch (error) {
            const message = error instanceof Error ? error.message : 'Unknown export error.';
            const failedJob = {
                ...job,
                status: 'failed',
                errorMessage: message,
            };
            emitJobUpdate(options.win, failedJob);
            completedJobs.push(failedJob);
        }
    }
    return completedJobs;
}
