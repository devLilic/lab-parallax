export type AppError = {
  type: 'validation' | 'project-load' | 'config' | 'ai' | 'unknown'
  code: string
  message: string
  recoverable: boolean
  details: Record<string, string | number>
}

type AppErrorInput = {
  type: AppError['type']
  code: string
  message: string
  recoverable: boolean
  details?: Record<string, string | number>
}

function createAppError(input: AppErrorInput): AppError {
  return {
    type: input.type,
    code: input.code,
    message: input.message,
    recoverable: input.recoverable,
    details: input.details ?? {},
  }
}

export function createValidationError(input: {
  code: string
  message: string
  field: string
}): AppError {
  return createAppError({
    type: 'validation',
    code: input.code,
    message: input.message,
    recoverable: true,
    details: {
      field: input.field,
    },
  })
}

export function createProjectLoadError(input: {
  path: string
  message: string
}): AppError {
  return createAppError({
    type: 'project-load',
    code: 'project-load-failed',
    message: input.message,
    recoverable: true,
    details: {
      path: input.path,
    },
  })
}

export function createConfigValidationError(input: {
  key: string
  message: string
}): AppError {
  return createAppError({
    type: 'config',
    code: 'config-invalid',
    message: input.message,
    recoverable: true,
    details: {
      key: input.key,
    },
  })
}

export function normalizeAppError(error: unknown): AppError {
  if (error instanceof Error) {
    return createAppError({
      type: 'unknown',
      code: 'unknown-error',
      message: error.message || 'Unknown error',
      recoverable: false,
    })
  }

  if (typeof error === 'string') {
    return createAppError({
      type: 'unknown',
      code: 'unknown-error',
      message: error,
      recoverable: false,
    })
  }

  return createAppError({
    type: 'unknown',
    code: 'unknown-error',
    message: 'Unknown error',
    recoverable: false,
  })
}
