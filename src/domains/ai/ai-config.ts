import type { AiConfig } from './model'

function readEnv(env: Record<string, string | undefined>, key: string): string {
  return (env[key] ?? '').trim()
}

export function parseAiConfig(env: Record<string, string | undefined>): AiConfig {
  const rawProvider = readEnv(env, 'LAB_PARALLAX_AI_PROVIDER').toLowerCase()
  const provider = rawProvider === '' ? 'mock' : rawProvider

  if (provider !== 'mock' && provider !== 'openai') {
    throw new Error(`Unsupported AI provider: ${provider}`)
  }

  return {
    provider,
    openAiApiKey: readEnv(env, 'OPENAI_API_KEY'),
    openAiModel: readEnv(env, 'OPENAI_MODEL') || 'gpt-4.1-mini',
  }
}
