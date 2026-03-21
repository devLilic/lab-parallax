import type { AiProviderId } from './model'
import type { AppError } from '@shared/validation/app-errors'

type ProviderErrorLike = {
  message?: string
  status?: number
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message || 'AI request failed.'
  }

  if (typeof error === 'object' && error !== null && 'message' in error) {
    const { message } = error as ProviderErrorLike

    if (typeof message === 'string' && message.trim() !== '') {
      return message
    }
  }

  if (typeof error === 'string' && error.trim() !== '') {
    return error
  }

  return 'AI request failed.'
}

function getErrorStatus(error: unknown): number | undefined {
  if (typeof error === 'object' && error !== null && 'status' in error) {
    const { status } = error as ProviderErrorLike

    if (typeof status === 'number') {
      return status
    }
  }

  return undefined
}

export function mapProviderErrorToAppError(
  error: unknown,
  context: {
    providerId: AiProviderId
  },
): AppError {
  const message = getErrorMessage(error)
  const status = getErrorStatus(error)
  const details: AppError['details'] = {
    providerId: context.providerId,
  }

  if (typeof status === 'number') {
    details.status = status
  }

  if (message.startsWith('AI provider is unavailable:')) {
    return {
      type: 'config',
      code: 'ai-provider-unavailable',
      message,
      recoverable: true,
      details,
    }
  }

  if (status === 401) {
    return {
      type: 'config',
      code: 'ai-auth-invalid',
      message,
      recoverable: true,
      details,
    }
  }

  if (status === 429) {
    return {
      type: 'ai',
      code: 'ai-rate-limited',
      message,
      recoverable: true,
      details,
    }
  }

  return {
    type: 'ai',
    code: 'ai-request-failed',
    message,
    recoverable: true,
    details,
  }
}
