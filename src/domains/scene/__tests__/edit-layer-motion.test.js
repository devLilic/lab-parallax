import { describe, expect, test } from 'vitest';
import { updateLayerMotion } from '../edit-layer-motion';
import { resolveLayerFrameState } from '../resolve-layer-frame-state';
function createScene() {
    return {
        id: 'MD STORY ONE',
        title: 'Scene title',
        sourceItemId: 'MD STORY ONE',
        layers: [
            {
                name: 'background',
                prompt: 'Skyline',
                assetPath: 'assets/backgrounds/skyline.png',
                movement: {
                    format: 'parallax-motion-v1',
                    version: 1,
                    timeline: [],
                },
            },
            {
                name: 'main',
                prompt: 'Anchor',
                assetPath: 'assets/main/anchor.png',
                movement: {
                    format: 'parallax-motion-v1',
                    version: 1,
                    timeline: [],
                },
            },
            {
                name: 'details',
                prompt: 'Particles',
                assetPath: 'assets/details/particles.png',
                movement: {
                    format: 'parallax-motion-v1',
                    version: 1,
                    timeline: [],
                },
            },
        ],
    };
}
describe('edit layer motion', () => {
    test('updates motion direction and amplitude using a deterministic directional keyframe', () => {
        const scene = updateLayerMotion(createScene(), {
            layerName: 'background',
            direction: 'left',
            amplitude: 18,
        });
        expect(resolveLayerFrameState(scene.layers[0], 1)).toEqual({
            x: -18,
            y: 0,
            scale: 1,
            opacity: 1,
        });
    });
    test('switches motion axis when the direction changes', () => {
        const scene = updateLayerMotion(createScene(), {
            layerName: 'background',
            direction: 'up',
            amplitude: 12,
        });
        expect(resolveLayerFrameState(scene.layers[0], 1)).toEqual({
            x: 0,
            y: -12,
            scale: 1,
            opacity: 1,
        });
    });
    test('clamps motion amplitude to a safe range', () => {
        const scene = updateLayerMotion(createScene(), {
            layerName: 'main',
            direction: 'right',
            amplitude: 999,
        });
        expect(resolveLayerFrameState(scene.layers[1], 1)).toEqual({
            x: 100,
            y: 0,
            scale: 1,
            opacity: 1,
        });
    });
});
