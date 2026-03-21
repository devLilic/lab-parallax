import { describe, expect, test } from 'vitest'
import { normalizeAiGenerationResult } from '../normalize-ai-generation-result'

describe('normalizeAiGenerationResult', () => {
  test('normalizes a valid provider payload into the stable application result shape', () => {
    expect(normalizeAiGenerationResult('openai', {
      format: 'parallax-motion-v1',
      layers: {
        background: {
          prompt: '  soft city skyline  ',
          movement: ' format: parallax-motion-v1\nversion: 1\nbackground pan-x 12 ',
        },
        main: {
          prompt: ' presenter portrait ',
          movement: 'format: parallax-motion-v1\nversion: 1\nmain scale 1.05',
        },
        details: {
          prompt: ' lower-third accents ',
          movement: 'format: parallax-motion-v1\nversion: 1\ndetails drift-y 8',
        },
      },
    })).toEqual({
      provider: 'openai',
      format: 'parallax-motion-v1',
      layers: {
        background: {
          prompt: 'soft city skyline',
          movement: 'format: parallax-motion-v1\nversion: 1\nbackground pan-x 12',
        },
        main: {
          prompt: 'presenter portrait',
          movement: 'format: parallax-motion-v1\nversion: 1\nmain scale 1.05',
        },
        details: {
          prompt: 'lower-third accents',
          movement: 'format: parallax-motion-v1\nversion: 1\ndetails drift-y 8',
        },
      },
    })
  })

  test('rejects payloads that do not provide exactly background, main, and details layers', () => {
    expect(() => normalizeAiGenerationResult('mock', {
      format: 'parallax-motion-v1',
      layers: {
        background: { prompt: 'bg', movement: 'format: parallax-motion-v1' },
        main: { prompt: 'main', movement: 'format: parallax-motion-v1' },
      },
    })).toThrow(/layer/i)
  })

  test('rejects payloads with an unsupported format marker', () => {
    expect(() => normalizeAiGenerationResult('openai', {
      format: 'parallax-motion-v2',
      layers: {
        background: { prompt: 'bg', movement: 'format: parallax-motion-v1' },
        main: { prompt: 'main', movement: 'format: parallax-motion-v1' },
        details: { prompt: 'details', movement: 'format: parallax-motion-v1' },
      },
    })).toThrow(/format/i)
  })

  test('is deterministic for repeated normalization of the same payload', () => {
    const payload = {
      format: 'parallax-motion-v1',
      layers: {
        background: { prompt: ' bg ', movement: 'format: parallax-motion-v1\nversion: 1\nbackground pan-x 4 ' },
        main: { prompt: ' main ', movement: 'format: parallax-motion-v1\nversion: 1\nmain zoom 1.02 ' },
        details: { prompt: ' details ', movement: 'format: parallax-motion-v1\nversion: 1\ndetails drift-y 2 ' },
      },
    }

    expect(normalizeAiGenerationResult('mock', payload)).toEqual(
      normalizeAiGenerationResult('mock', payload),
    )
  })
})
