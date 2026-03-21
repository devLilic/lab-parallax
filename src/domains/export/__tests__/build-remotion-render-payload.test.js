import { describe, expect, test } from 'vitest';
import { buildRemotionRenderPayload } from '../build-remotion-render-payload';
function createScene() {
    return {
        id: 'MD STORY ONE',
        title: 'Story One',
        sourceItemId: 'MD STORY ONE',
        layers: [
            { name: 'background', prompt: 'Skyline', assetPath: 'assets/backgrounds/one.png', movement: { format: 'parallax-motion-v1', version: 1, timeline: [] } },
            { name: 'main', prompt: 'Anchor', assetPath: 'assets/main/one.png', movement: { format: 'parallax-motion-v1', version: 1, timeline: [] } },
            { name: 'details', prompt: 'Particles', assetPath: 'assets/details/one.png', movement: { format: 'parallax-motion-v1', version: 1, timeline: [] } },
        ],
    };
}
describe('build Remotion render payload', () => {
    test('builds a renderer payload from a selected scene', () => {
        expect(buildRemotionRenderPayload(createScene(), {
            compositionId: 'ParallaxScene',
            fps: 30,
            durationFrames: 150,
            width: 1920,
            height: 1080,
        })).toEqual({
            compositionId: 'ParallaxScene',
            outputStem: 'story-one',
            inputProps: {
                scene: createScene(),
            },
            renderConfig: {
                fps: 30,
                durationFrames: 150,
                width: 1920,
                height: 1080,
            },
        });
    });
    test('keeps payload creation deterministic for repeated calls', () => {
        const scene = createScene();
        const options = {
            compositionId: 'ParallaxScene',
            fps: 25,
            durationFrames: 125,
            width: 1280,
            height: 720,
        };
        expect(buildRemotionRenderPayload(scene, options)).toEqual(buildRemotionRenderPayload(scene, options));
    });
    test('derives a deterministic output stem from the scene title fallback chain', () => {
        const scene = {
            ...createScene(),
            title: '',
            id: 'MD STORY CUSTOM',
        };
        expect(buildRemotionRenderPayload(scene, {
            compositionId: 'ParallaxScene',
            fps: 30,
            durationFrames: 150,
            width: 1920,
            height: 1080,
        }).outputStem).toBe('md-story-custom');
    });
});
