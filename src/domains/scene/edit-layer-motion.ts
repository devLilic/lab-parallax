import type { ParallaxScene } from './model'

export type LayerMotionDirection = 'left' | 'right' | 'up' | 'down'

function clampAmplitude(amplitude: number): number {
  return Math.min(Math.max(amplitude, 0), 100)
}

export function updateLayerMotion(
  scene: ParallaxScene,
  input: {
    layerName: 'background' | 'main' | 'details'
    direction: LayerMotionDirection
    amplitude: number
  },
): ParallaxScene {
  const amplitude = clampAmplitude(input.amplitude)

  return {
    ...scene,
    layers: scene.layers.map((layer) => {
      if (layer.name !== input.layerName) {
        return layer
      }

      const filteredTimeline = layer.movement.timeline.filter(
        (entry) => !(entry.target === layer.name && entry.at === 1 && (
          entry.action === 'pan-x' || entry.action === 'drift-y'
        )),
      )

      const motionEntry = input.direction === 'left'
        ? { at: 1, target: layer.name, action: 'pan-x', value: String(-amplitude) }
        : input.direction === 'right'
          ? { at: 1, target: layer.name, action: 'pan-x', value: String(amplitude) }
          : input.direction === 'up'
            ? { at: 1, target: layer.name, action: 'drift-y', value: String(-amplitude) }
            : { at: 1, target: layer.name, action: 'drift-y', value: String(amplitude) }

      return {
        ...layer,
        movement: {
          ...layer.movement,
          timeline: [...filteredTimeline, motionEntry].sort((left, right) => left.at - right.at),
        },
      }
    }) as typeof scene.layers,
  }
}
