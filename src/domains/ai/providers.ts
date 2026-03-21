import type {
  AiConfig,
  AiProvider,
  AiSuggestionRequest,
  AiSuggestionResult,
} from './model'

async function createPlaceholderSuggestion(
  provider: AiSuggestionResult['provider'],
  request: AiSuggestionRequest,
): Promise<AiSuggestionResult> {
  return {
    provider,
    title: request.title,
    intro: request.intro,
  }
}

export function createMockAiProvider(): AiProvider {
  return {
    id: 'mock',
    label: 'Mock Provider',
    isConfigured: true,
    generateSuggestion: async (request) => createPlaceholderSuggestion('mock', request),
  }
}

export function createOpenAiProvider(config: AiConfig): AiProvider {
  return {
    id: 'openai',
    label: 'OpenAI',
    isConfigured: Boolean(config.openAiApiKey),
    generateSuggestion: async (request) => createPlaceholderSuggestion('openai', request),
  }
}
