import type { ParallaxScene } from '@domains/scene'
import type { RemotionRenderPayload } from './model'
import { toExportStem } from './shared'

export function buildRemotionRenderPayload(
  scene: ParallaxScene,
  options: {
    compositionId: string
    fps: number
    durationFrames: number
    width: number
    height: number
  },
): RemotionRenderPayload {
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
  }
}
