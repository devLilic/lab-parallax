export type AppError = {
    type: 'validation' | 'project-load' | 'config' | 'ai' | 'unknown';
    code: string;
    message: string;
    recoverable: boolean;
    details: Record<string, string | number>;
};
export declare function createValidationError(input: {
    code: string;
    message: string;
    field: string;
}): AppError;
export declare function createProjectLoadError(input: {
    path: string;
    message: string;
}): AppError;
export declare function createConfigValidationError(input: {
    key: string;
    message: string;
}): AppError;
export declare function normalizeAppError(error: unknown): AppError;
