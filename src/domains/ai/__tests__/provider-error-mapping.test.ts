import { describe, expect, it } from 'vitest'
import { mapProviderErrorToAppError } from '@domains/ai/provider-error-mapping'
import type { AppError } from '@shared/validation/app-errors'

describe('mapProviderErrorToAppError', () => {
  it('maps provider availability failures into app config errors', () => {
    const error = mapProviderErrorToAppError(
      new Error('AI provider is unavailable: openai'),
      { providerId: 'openai' },
    )

    expect(error).toEqual<AppError>({
      type: 'config',
      code: 'ai-provider-unavailable',
      message: 'AI provider is unavailable: openai',
      recoverable: true,
      details: {
        providerId: 'openai',
      },
    })
  })

  it('maps rate limit responses into retryable ai errors', () => {
    const error = mapProviderErrorToAppError(
      { message: 'Too many requests', status: 429 },
      { providerId: 'openai' },
    )

    expect(error).toEqual<AppError>({
      type: 'ai',
      code: 'ai-rate-limited',
      message: 'Too many requests',
      recoverable: true,
      details: {
        providerId: 'openai',
        status: 429,
      },
    })
  })

  it('maps authentication failures into config errors', () => {
    const error = mapProviderErrorToAppError(
      { message: 'Invalid API key', status: 401 },
      { providerId: 'openai' },
    )

    expect(error).toEqual<AppError>({
      type: 'config',
      code: 'ai-auth-invalid',
      message: 'Invalid API key',
      recoverable: true,
      details: {
        providerId: 'openai',
        status: 401,
      },
    })
  })

  it('falls back to a generic ai request error for unknown provider failures', () => {
    const error = mapProviderErrorToAppError(
      new Error('Socket hang up'),
      { providerId: 'mock' },
    )

    expect(error).toEqual<AppError>({
      type: 'ai',
      code: 'ai-request-failed',
      message: 'Socket hang up',
      recoverable: true,
      details: {
        providerId: 'mock',
      },
    })
  })
})
