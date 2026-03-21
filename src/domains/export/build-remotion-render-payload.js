import { toExportStem } from './shared';
export function buildRemotionRenderPayload(scene, options) {
    return {
        compositionId: options.compositionId,
        outputStem: toExportStem(scene.title || scene.id),
        inputProps: {
            scene,
        },
        renderConfig: {
            fps: options.fps,
            durationFrames: options.durationFrames,
            width: options.width,
            height: options.height,
        },
    };
}
