import { describe, expect, test } from 'vitest'
import {
  createAiProviderRegistry,
  selectAiProvider,
} from '../provider-registry'
import type { AiConfig } from '../model'

function createConfig(overrides: Partial<AiConfig> = {}): AiConfig {
  return {
    provider: 'mock',
    openAiApiKey: '',
    openAiModel: 'gpt-4.1-mini',
    ...overrides,
  }
}

describe('AI provider registry', () => {
  test('creates deterministic provider entries with configuration state', () => {
    const providers = createAiProviderRegistry(createConfig({
      provider: 'openai',
      openAiApiKey: 'sk-test',
    }))

    expect(providers.map((provider) => ({
      id: provider.id,
      isConfigured: provider.isConfigured,
    }))).toEqual([
      { id: 'mock', isConfigured: true },
      { id: 'openai', isConfigured: true },
    ])
  })

  test('marks openai as unavailable when its api key is missing', () => {
    const providers = createAiProviderRegistry(createConfig({
      provider: 'openai',
      openAiApiKey: '',
    }))

    expect(providers.find((provider) => provider.id === 'openai')).toMatchObject({
      isConfigured: false,
    })
  })

  test('selects the requested provider by id', () => {
    const providers = createAiProviderRegistry(createConfig({
      provider: 'openai',
      openAiApiKey: 'sk-test',
    }))

    expect(selectAiProvider(providers, 'openai')).toMatchObject({
      id: 'openai',
      label: 'OpenAI',
    })
  })

  test('throws when selecting an unknown provider', () => {
    const providers = createAiProviderRegistry(createConfig())

    expect(() => selectAiProvider(providers, 'openai')).toThrow(/provider/i)
  })
})
