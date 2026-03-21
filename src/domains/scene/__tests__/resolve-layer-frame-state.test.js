import { describe, expect, test } from 'vitest';
import { resolveLayerFrameState } from '../resolve-layer-frame-state';
function createLayer(overrides = {}) {
    return {
        name: 'background',
        prompt: 'soft skyline',
        assetPath: 'assets/backgrounds/skyline.png',
        movement: {
            format: 'parallax-motion-v1',
            version: 1,
            timeline: [
                { at: 0, target: 'background', action: 'pan-x', value: '12' },
                { at: 0.8, target: 'background', action: 'drift-y', value: '8' },
                { at: 1.2, target: 'main', action: 'scale', value: '1.05' },
                { at: 1.5, target: 'background', action: 'scale', value: '1.1' },
                { at: 2, target: 'background', action: 'opacity', value: '0.6' },
            ],
        },
        ...overrides,
    };
}
describe('resolveLayerFrameState', () => {
    test('returns safe default transforms before any layer instructions apply', () => {
        expect(resolveLayerFrameState(createLayer(), -0.1)).toEqual({
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
        });
    });
    test('applies only this layer target instructions in timeline order', () => {
        expect(resolveLayerFrameState(createLayer(), 1.7)).toEqual({
            x: 12,
            y: 8,
            scale: 1.1,
            opacity: 1,
        });
    });
    test('keeps the latest applicable value per transform at the requested time', () => {
        const layer = createLayer({
            movement: {
                format: 'parallax-motion-v1',
                version: 1,
                timeline: [
                    { at: 0, target: 'background', action: 'pan-x', value: '10' },
                    { at: 0.4, target: 'background', action: 'pan-x', value: '14' },
                    { at: 0.8, target: 'background', action: 'opacity', value: '0.75' },
                ],
            },
        });
        expect(resolveLayerFrameState(layer, 0.9)).toEqual({
            x: 14,
            y: 0,
            scale: 1,
            opacity: 0.75,
        });
    });
    test('is deterministic for repeated resolution of the same layer and time', () => {
        const layer = createLayer();
        expect(resolveLayerFrameState(layer, 2.1)).toEqual(resolveLayerFrameState(layer, 2.1));
    });
});
