export type ParallaxMotionV1Script = {
  format: 'parallax-motion-v1'
  version: 1
  timeline: Array<{
    at: number
    target: 'background' | 'main' | 'details'
    action: string
    value: string
  }>
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isTarget(value: unknown): value is 'background' | 'main' | 'details' {
  return value === 'background' || value === 'main' || value === 'details'
}

export function validateParallaxMotionV1Script(
  script: unknown,
): ParallaxMotionV1Script {
  if (!isRecord(script)) {
    throw new Error('Movement script must be an object.')
  }

  if (script.format !== 'parallax-motion-v1') {
    throw new Error('Movement script format must be parallax-motion-v1.')
  }

  if (script.version !== 1) {
    throw new Error('Movement script version must be 1.')
  }

  if (!Array.isArray(script.timeline)) {
    throw new Error('Movement script timeline must be an array.')
  }

  return {
    format: 'parallax-motion-v1',
    version: 1,
    timeline: script.timeline.map((entry) => {
      if (!isRecord(entry)) {
        throw new Error('Movement script timeline entries must be objects.')
      }

      if (typeof entry.at !== 'number' || Number.isNaN(entry.at)) {
        throw new Error('Movement script timeline entries must include a numeric "at" value.')
      }

      if (!isTarget(entry.target)) {
        throw new Error('Movement script timeline entries must target background, main, or details.')
      }

      if (typeof entry.action !== 'string' || entry.action.trim() === '') {
        throw new Error('Movement script timeline entries must include an action.')
      }

      if (typeof entry.value !== 'string' || entry.value.trim() === '') {
        throw new Error('Movement script timeline entries must include a value.')
      }

      return {
        at: entry.at,
        target: entry.target,
        action: entry.action,
        value: entry.value,
      }
    }),
  }
}
