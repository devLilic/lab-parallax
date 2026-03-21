import type { PlaylistItem } from '@domains/playlist'
import { createParallaxSceneFromPlaylistItem } from '@domains/scene/scene-model'
import type { ParallaxScene } from '@domains/scene/model'

export function createLabPreviewScene(item: PlaylistItem): ParallaxScene {
  const scene = createParallaxSceneFromPlaylistItem(item)
  const title = item.editableTitle || item.originalTitle || item.baseSlug
  const intro = item.editableIntro || item.originalIntro || ''

  return {
    ...scene,
    layers: [
      {
        ...scene.layers[0],
        prompt: title,
        movement: {
          format: 'parallax-motion-v1',
          version: 1,
          timeline: [
            { at: 0, target: 'background', action: 'pan-x', value: '-20' },
            { at: 1.6, target: 'background', action: 'pan-x', value: '18' },
            { at: 3.2, target: 'background', action: 'drift-y', value: '-10' },
            { at: 4.2, target: 'background', action: 'opacity', value: '0.9' },
          ],
        },
      },
      {
        ...scene.layers[1],
        prompt: title,
        movement: {
          format: 'parallax-motion-v1',
          version: 1,
          timeline: [
            { at: 0, target: 'main', action: 'scale', value: '1' },
            { at: 1.2, target: 'main', action: 'scale', value: '1.05' },
            { at: 2.6, target: 'main', action: 'pan-x', value: '14' },
            { at: 4, target: 'main', action: 'pan-x', value: '-8' },
          ],
        },
      },
      {
        ...scene.layers[2],
        prompt: intro,
        movement: {
          format: 'parallax-motion-v1',
          version: 1,
          timeline: [
            { at: 0, target: 'details', action: 'opacity', value: '0.74' },
            { at: 1, target: 'details', action: 'opacity', value: '1' },
            { at: 2, target: 'details', action: 'drift-y', value: '-8' },
            { at: 3.6, target: 'details', action: 'drift-y', value: '6' },
          ],
        },
      },
    ],
  }
}
