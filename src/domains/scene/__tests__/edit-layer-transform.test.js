import { describe, expect, test } from 'vitest';
import { updateLayerOpacity, updateLayerPosition } from '../edit-layer-transform';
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
describe('edit layer transform', () => {
    test('updates a layer base position without disturbing other layers', () => {
        const scene = updateLayerPosition(createScene(), {
            layerName: 'main',
            x: 24,
            y: -12,
        });
        expect(resolveLayerFrameState(scene.layers[1], 0)).toEqual({
            x: 24,
            y: -12,
            scale: 1,
            opacity: 1,
        });
        expect(resolveLayerFrameState(scene.layers[0], 0)).toEqual({
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
        });
    });
    test('updates a layer opacity and clamps invalid values safely', () => {
        const scene = updateLayerOpacity(createScene(), {
            layerName: 'details',
            opacity: 1.4,
        });
        expect(resolveLayerFrameState(scene.layers[2], 0)).toEqual({
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
        });
        const clampedLow = updateLayerOpacity(scene, {
            layerName: 'details',
            opacity: -2,
        });
        expect(resolveLayerFrameState(clampedLow.layers[2], 0)).toEqual({
            x: 0,
            y: 0,
            scale: 1,
            opacity: 0,
        });
    });
    test('is deterministic for repeated transform updates with the same payload', () => {
        const scene = createScene();
        const patch = { layerName: 'background', x: -18, y: 6 };
        expect(updateLayerPosition(scene, patch)).toEqual(updateLayerPosition(scene, patch));
    });
});
