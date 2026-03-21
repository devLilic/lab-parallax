import { toExportStem } from './shared';
export function buildExportJobs(project, options) {
    return project.scenes
        .filter((scene) => options.selectedSceneIds.includes(scene.id))
        .map((scene) => ({
        sceneId: scene.id,
        sceneTitle: scene.title,
        outputPath: `${options.outputDirectory}/${toExportStem(scene.title || scene.id)}.mp4`,
        status: 'pending',
    }));
}
