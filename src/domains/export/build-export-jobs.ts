import type { EditableProject } from '@domains/scene'
import type { BuildExportJobsOptions, ExportJob } from './model'
import { toExportStem } from './shared'

export function buildExportJobs(
  project: EditableProject,
  options: BuildExportJobsOptions,
): ExportJob[] {
  return project.scenes
    .filter((scene) => options.selectedSceneIds.includes(scene.id))
    .map((scene) => ({
      sceneId: scene.id,
      sceneTitle: scene.title,
      outputPath: `${options.outputDirectory}/${toExportStem(scene.title || scene.id)}.mp4`,
      status: 'pending' as const,
    }))
}
