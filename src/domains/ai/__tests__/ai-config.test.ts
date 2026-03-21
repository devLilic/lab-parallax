import { describe, expect, test } from 'vitest'
import { parseAiConfig } from '../ai-config'

describe('parseAiConfig', () => {
  test('reads explicit provider and OpenAI settings from env-like input', () => {
    expect(parseAiConfig({
      LAB_PARALLAX_AI_PROVIDER: 'openai',
      OPENAI_API_KEY: 'sk-test',
      OPENAI_MODEL: 'gpt-4.1-mini',
    })).toEqual({
      provider: 'openai',
      openAiApiKey: 'sk-test',
      openAiModel: 'gpt-4.1-mini',
    })
  })

  test('falls back to deterministic defaults when env values are missing', () => {
    expect(parseAiConfig({})).toEqual({
      provider: 'mock',
      openAiApiKey: '',
      openAiModel: 'gpt-4.1-mini',
    })
  })

  test('normalizes provider casing and trims env values', () => {
    expect(parseAiConfig({
      LAB_PARALLAX_AI_PROVIDER: ' OPENAI ',
      OPENAI_API_KEY: '  sk-live  ',
      OPENAI_MODEL: '  gpt-4.1  ',
    })).toEqual({
      provider: 'openai',
      openAiApiKey: 'sk-live',
      openAiModel: 'gpt-4.1',
    })
  })

  test('rejects unsupported provider ids', () => {
    expect(() => parseAiConfig({
      LAB_PARALLAX_AI_PROVIDER: 'anthropic',
    })).toThrow(/provider/i)
  })
})
