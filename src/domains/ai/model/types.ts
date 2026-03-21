export type AiProviderId = 'openai' | 'mock'

export type AiSuggestionRequest = {
  itemId: string
  title: string
  intro: string
}

export type AiSuggestionResult = {
  title: string
  intro: string
  provider: AiProviderId
}

export type ParallaxLayerKey = 'background' | 'main' | 'details'

export type AiGenerationRequest = {
  itemId: string
  title: string
  intro: string
  format: 'parallax-motion-v1'
  layers: [ParallaxLayerKey, ParallaxLayerKey, ParallaxLayerKey]
}

export type AiGenerationLayerResult = {
  prompt: string
  movement: string
}

export type AiGenerationResult = {
  provider: AiProviderId
  format: 'parallax-motion-v1'
  layers: Record<ParallaxLayerKey, AiGenerationLayerResult>
}

export type AiProvider = {
  id: AiProviderId
  label: string
  isConfigured: boolean
  generateSuggestion: (request: AiSuggestionRequest) => Promise<AiSuggestionResult>
}

export type AiConfig = {
  provider: AiProviderId
  openAiApiKey: string
  openAiModel: string
}
