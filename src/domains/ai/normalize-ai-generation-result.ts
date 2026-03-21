import type { AiGenerationResult, AiProviderId } from './model'
import { normalizeWhitespace } from '@shared/utils/normalize-whitespace'
import { trimMultilineText } from '@shared/utils/trim-multiline-text'

const REQUIRED_LAYERS = ['background', 'main', 'details'] as const

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

export function normalizeAiGenerationResult(
  provider: AiProviderId,
  payload: unknown,
): AiGenerationResult {
  if (!isRecord(payload)) {
    throw new Error('AI generation payload must be an object.')
  }

  if (payload.format !== 'parallax-motion-v1') {
    throw new Error('AI generation payload must use the parallax-motion-v1 format.')
  }

  if (!isRecord(payload.layers)) {
    throw new Error('AI generation payload must provide a layer object.')
  }

  const layerKeys = Object.keys(payload.layers).sort()
  const expectedKeys = [...REQUIRED_LAYERS].sort()

  if (
    layerKeys.length !== expectedKeys.length ||
    layerKeys.some((key, index) => key !== expectedKeys[index])
  ) {
    throw new Error('AI generation payload must contain exactly the background, main, and details layers.')
  }

  return {
    provider,
    format: 'parallax-motion-v1',
    layers: {
      background: normalizeLayer(payload.layers.background),
      main: normalizeLayer(payload.layers.main),
      details: normalizeLayer(payload.layers.details),
    },
  }
}

function normalizeLayer(layer: unknown) {
  if (!isRecord(layer)) {
    throw new Error('Each AI generation layer must be an object.')
  }

  return {
    prompt: normalizeWhitespace(typeof layer.prompt === 'string' ? layer.prompt : ''),
    movement: trimMultilineText(typeof layer.movement === 'string' ? layer.movement : ''),
  }
}
