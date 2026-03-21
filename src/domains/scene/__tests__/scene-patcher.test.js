import { describe, expect, test } from 'vitest';
import { patchParallaxScene } from '../scene-patcher';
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
describe('scene patcher', () => {
    test('patches scene metadata and named layer fields immutably', () => {
        const original = createScene();
        const patched = patchParallaxScene(original, {
            title: 'Edited scene title',
            layers: [
                {
                    name: 'details',
                    prompt: 'Refined particles',
                    assetPath: 'assets/details/refined-particles.png',
                },
            ],
        });
        expect(patched).toEqual({
            ...original,
            title: 'Edited scene title',
            layers: [
                original.layers[0],
                original.layers[1],
                {
                    ...original.layers[2],
                    prompt: 'Refined particles',
                    assetPath: 'assets/details/refined-particles.png',
                },
            ],
        });
        expect(patched).not.toBe(original);
    });
    test('ignores empty layer patches and preserves layer ordering safely', () => {
        const original = createScene();
        const patched = patchParallaxScene(original, {
            layers: [
                {
                    name: 'main',
                },
            ],
        });
        expect(patched).toEqual(original);
        expect(patched.layers.map((layer) => layer.name)).toEqual([
            'background',
            'main',
            'details',
        ]);
    });
    test('is deterministic for repeated scene patches with the same payload', () => {
        const scene = createScene();
        const patch = {
            title: 'Edited scene title',
            layers: [{ name: 'background', prompt: 'Night skyline' }],
        };
        expect(patchParallaxScene(scene, patch)).toEqual(patchParallaxScene(scene, patch));
    });
});
