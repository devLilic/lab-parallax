import { describe, expect, it } from 'vitest';
import { createConfigValidationError, createProjectLoadError, createValidationError, normalizeAppError, } from '@shared/validation/app-errors';
describe('app error helpers', () => {
    it('creates a validation error with a stable contract', () => {
        const error = createValidationError({
            code: 'missing-title',
            message: 'Title is required.',
            field: 'title',
        });
        expect(error).toEqual({
            type: 'validation',
            code: 'missing-title',
            message: 'Title is required.',
            recoverable: true,
            details: {
                field: 'title',
            },
        });
    });
    it('creates a project load error for invalid project content', () => {
        const error = createProjectLoadError({
            path: 'C:/Projects/lab-parallax/tmp/project.json',
            message: 'Project file could not be parsed.',
        });
        expect(error).toEqual({
            type: 'project-load',
            code: 'project-load-failed',
            message: 'Project file could not be parsed.',
            recoverable: true,
            details: {
                path: 'C:/Projects/lab-parallax/tmp/project.json',
            },
        });
    });
    it('creates a config validation error with config key details', () => {
        const error = createConfigValidationError({
            key: 'OPENAI_API_KEY',
            message: 'OPENAI_API_KEY must be set when provider is openai.',
        });
        expect(error).toEqual({
            type: 'config',
            code: 'config-invalid',
            message: 'OPENAI_API_KEY must be set when provider is openai.',
            recoverable: true,
            details: {
                key: 'OPENAI_API_KEY',
            },
        });
    });
    it('normalizes unknown thrown values into a stable unknown app error', () => {
        expect(normalizeAppError(new Error('Unexpected failure'))).toEqual({
            type: 'unknown',
            code: 'unknown-error',
            message: 'Unexpected failure',
            recoverable: false,
            details: {},
        });
        expect(normalizeAppError('plain failure')).toEqual({
            type: 'unknown',
            code: 'unknown-error',
            message: 'plain failure',
            recoverable: false,
            details: {},
        });
    });
});
