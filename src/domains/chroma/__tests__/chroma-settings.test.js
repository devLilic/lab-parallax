import { describe, expect, test } from 'vitest';
import { createDefaultChromaKeySettings, validateChromaKeySettings, } from '../chroma-settings';
describe('chroma key settings', () => {
    test('creates stable safe default settings', () => {
        expect(createDefaultChromaKeySettings()).toEqual({
            enabled: false,
            keyColor: '#00ff00',
            similarity: 0.4,
            smoothness: 0.12,
            spill: 0.18,
        });
    });
    test('validates and normalizes a valid settings payload', () => {
        expect(validateChromaKeySettings({
            enabled: true,
            keyColor: '#11AA33',
            similarity: 0.55,
            smoothness: 0.2,
            spill: 0.08,
        })).toEqual({
            enabled: true,
            keyColor: '#11aa33',
            similarity: 0.55,
            smoothness: 0.2,
            spill: 0.08,
        });
    });
    test('clamps out-of-range numeric parameters safely', () => {
        expect(validateChromaKeySettings({
            enabled: true,
            keyColor: '#00ff00',
            similarity: 8,
            smoothness: -2,
            spill: 4,
        })).toEqual({
            enabled: true,
            keyColor: '#00ff00',
            similarity: 1,
            smoothness: 0,
            spill: 1,
        });
    });
    test('rejects invalid key colors', () => {
        expect(() => validateChromaKeySettings({
            enabled: true,
            keyColor: 'green',
            similarity: 0.4,
            smoothness: 0.1,
            spill: 0.2,
        })).toThrow(/color/i);
    });
});
