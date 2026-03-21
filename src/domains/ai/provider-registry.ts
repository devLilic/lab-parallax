import type { AiConfig, AiProvider, AiProviderId } from './model'
import { createMockAiProvider, createOpenAiProvider } from './providers'

export function createAiProviderRegistry(config: AiConfig): AiProvider[] {
  return [
    createMockAiProvider(),
    createOpenAiProvider(config),
  ]
}

export function selectAiProvider(
  providers: AiProvider[],
  providerId: AiProviderId,
): AiProvider {
  const provider = providers.find((entry) => entry.id === providerId)

  if (!provider || !provider.isConfigured) {
    throw new Error(`AI provider is unavailable: ${providerId}`)
  }

  return provider
}
