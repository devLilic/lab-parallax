function createAppError(input) {
    return {
        type: input.type,
        code: input.code,
        message: input.message,
        recoverable: input.recoverable,
        details: input.details ?? {},
    };
}
export function createValidationError(input) {
    return createAppError({
        type: 'validation',
        code: input.code,
        message: input.message,
        recoverable: true,
        details: {
            field: input.field,
        },
    });
}
export function createProjectLoadError(input) {
    return createAppError({
        type: 'project-load',
        code: 'project-load-failed',
        message: input.message,
        recoverable: true,
        details: {
            path: input.path,
        },
    });
}
export function createConfigValidationError(input) {
    return createAppError({
        type: 'config',
        code: 'config-invalid',
        message: input.message,
        recoverable: true,
        details: {
            key: input.key,
        },
    });
}
export function normalizeAppError(error) {
    if (error instanceof Error) {
        return createAppError({
            type: 'unknown',
            code: 'unknown-error',
            message: error.message || 'Unknown error',
            recoverable: false,
        });
    }
    if (typeof error === 'string') {
        return createAppError({
            type: 'unknown',
            code: 'unknown-error',
            message: error,
            recoverable: false,
        });
    }
    return createAppError({
        type: 'unknown',
        code: 'unknown-error',
        message: 'Unknown error',
        recoverable: false,
    });
}
