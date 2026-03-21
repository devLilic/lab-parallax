import type { ParallaxLayer } from './model'

export type ResolvedLayerFrameState = {
  x: number
  y: number
  scale: number
  opacity: number
}

function parseNumericValue(value: string): number {
  const parsedValue = Number(value)

  return Number.isNaN(parsedValue) ? 0 : parsedValue
}

export function resolveLayerFrameState(
  layer: ParallaxLayer,
  timeSeconds: number,
): ResolvedLayerFrameState {
  const resolvedState: ResolvedLayerFrameState = {
    x: 0,
    y: 0,
    scale: 1,
    opacity: 1,
  }

  const sortedTimeline = [...layer.movement.timeline].sort((left, right) => left.at - right.at)

  for (const step of sortedTimeline) {
    if (step.target !== layer.name || step.at > timeSeconds) {
      continue
    }

    if (step.action === 'pan-x') {
      resolvedState.x = parseNumericValue(step.value)
      continue
    }

    if (step.action === 'drift-y') {
      resolvedState.y = parseNumericValue(step.value)
      continue
    }

    if (step.action === 'scale') {
      resolvedState.scale = parseNumericValue(step.value)
      continue
    }

    if (step.action === 'opacity') {
      resolvedState.opacity = parseNumericValue(step.value)
    }
  }

  return resolvedState
}
