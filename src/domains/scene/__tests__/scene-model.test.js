import { describe, expect, test } from 'vitest';
import { createParallaxSceneFromPlaylistItem } from '../scene-model';
function createPlaylistItem(overrides = {}) {
    return {
        baseSlug: 'MD STORY ONE',
        sourceOrder: 0,
        title: 'Original title',
        originalTitle: 'Original title',
        editableTitle: 'Edited title',
        originalIntro: 'Original intro',
        editableIntro: 'Edited intro',
        originalBeta: '',
        editableBeta: '',
        originalOff: '',
        editableOff: '',
        originalLive: '',
        editableLive: '',
        originalSnc: '',
        editableSnc: '',
        sources: {},
        isSupported: true,
        ...overrides,
    };
}
describe('createParallaxSceneFromPlaylistItem', () => {
    test('creates a scene model with exactly background, main, and details layers', () => {
        expect(createParallaxSceneFromPlaylistItem(createPlaylistItem())).toMatchObject({
            id: 'MD STORY ONE',
            title: 'Edited title',
            sourceItemId: 'MD STORY ONE',
            layers: [
                { name: 'background' },
                { name: 'main' },
                { name: 'details' },
            ],
        });
    });
    test('uses safe defaults for prompts, assets, and movement scripts', () => {
        const scene = createParallaxSceneFromPlaylistItem(createPlaylistItem());
        expect(scene.layers).toEqual([
            {
                name: 'background',
                prompt: '',
                assetPath: '',
                movement: { format: 'parallax-motion-v1', version: 1, timeline: [] },
            },
            {
                name: 'main',
                prompt: '',
                assetPath: '',
                movement: { format: 'parallax-motion-v1', version: 1, timeline: [] },
            },
            {
                name: 'details',
                prompt: '',
                assetPath: '',
                movement: { format: 'parallax-motion-v1', version: 1, timeline: [] },
            },
        ]);
    });
    test('is deterministic for repeated creation from the same playlist item', () => {
        const item = createPlaylistItem();
        expect(createParallaxSceneFromPlaylistItem(item)).toEqual(createParallaxSceneFromPlaylistItem(item));
    });
});
