import type { PlaylistItem } from '@domains/playlist'
import type { ParallaxLayer, ParallaxLayerName, ParallaxScene } from './model'

function createEmptyMovementScript() {
  return {
    format: 'parallax-motion-v1' as const,
    version: 1 as const,
    timeline: [],
  }
}

function createDefaultLayer(name: ParallaxLayerName): ParallaxLayer {
  return {
    name,
    prompt: '',
    assetPath: '',
    movement: createEmptyMovementScript(),
  }
}

export function createParallaxSceneFromPlaylistItem(
  item: PlaylistItem,
): ParallaxScene {
  return {
    id: item.baseSlug,
    title: item.editableTitle,
    sourceItemId: item.baseSlug,
    layers: [
      createDefaultLayer('background'),
      createDefaultLayer('main'),
      createDefaultLayer('details'),
    ],
  }
}
