import type { ParallaxScene } from './model'
import { patchParallaxScene } from './scene-patcher'

function upsertTimelineValue(
  scene: ParallaxScene,
  layerName: 'background' | 'main' | 'details',
  action: 'pan-x' | 'drift-y' | 'opacity',
  value: number,
): ParallaxScene {
  return {
    ...scene,
    layers: scene.layers.map((layer) => {
      if (layer.name !== layerName) {
        return layer
      }

      const filteredTimeline = layer.movement.timeline.filter(
        (entry) => !(entry.target === layer.name && entry.action === action && entry.at === 0),
      )

      return {
        ...layer,
        movement: {
          ...layer.movement,
          timeline: [
            ...filteredTimeline,
            {
              at: 0,
              target: layer.name,
              action,
              value: String(value),
            },
          ].sort((left, right) => left.at - right.at),
        },
      }
    }) as typeof scene.layers,
  }
}

function clampOpacity(opacity: number): number {
  return Math.min(Math.max(opacity, 0), 1)
}

export function updateLayerPosition(
  scene: ParallaxScene,
  input: { layerName: 'background' | 'main' | 'details'; x: number; y: number },
): ParallaxScene {
  const withX = upsertTimelineValue(scene, input.layerName, 'pan-x', input.x)

  return upsertTimelineValue(withX, input.layerName, 'drift-y', input.y)
}

export function updateLayerOpacity(
  scene: ParallaxScene,
  input: { layerName: 'background' | 'main' | 'details'; opacity: number },
): ParallaxScene {
  return upsertTimelineValue(scene, input.layerName, 'opacity', clampOpacity(input.opacity))
}
