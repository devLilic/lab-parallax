import { describe, expect, test } from 'vitest';
import { buildPlaylistFromSections } from '../build-playlist-from-sections';
function createStorySection(baseSlug, variant, text) {
    return {
        anchorName: `${baseSlug}-${variant}`,
        heading: `${baseSlug}-${variant}`,
        baseSlug,
        kind: {
            family: 'story',
            variant,
            isStory: true,
            isUtility: false,
        },
        paragraphs: [text],
        text,
    };
}
function createUtilitySection(heading, variant) {
    return {
        anchorName: heading,
        heading,
        baseSlug: heading,
        kind: {
            family: 'utility',
            variant,
            isStory: false,
            isUtility: true,
        },
        paragraphs: [heading],
        text: heading,
    };
}
describe('buildPlaylistFromSections', () => {
    test('groups sections with the same base slug into one playlist item and preserves order by first relevant story occurrence', () => {
        const playlist = buildPlaylistFromSections([
            createUtilitySection('HEADLINES-INTRO', 'HEADLINES'),
            createStorySection('MD STORY ONE', 'BETA', 'Story one beta.'),
            createStorySection('MD STORY TWO', 'INTRO', 'Story two intro.'),
            createStorySection('MD STORY ONE', 'INTRO', 'Story one intro.'),
            createStorySection('MD STORY ONE', 'SNC', 'Story one sync.'),
            createStorySection('MD STORY TWO', 'OFF', 'Story two off.'),
            createUtilitySection('PA-INTRO', 'PA'),
        ]);
        expect(playlist.map((item) => item.baseSlug)).toEqual([
            'MD STORY ONE',
            'MD STORY TWO',
        ]);
        expect(playlist[0]).toMatchObject({
            sourceOrder: 1,
            originalIntro: 'Story one intro.',
            originalBeta: 'Story one beta.',
            originalSnc: 'Story one sync.',
        });
        expect(playlist[1]).toMatchObject({
            sourceOrder: 2,
            originalIntro: 'Story two intro.',
            originalOff: 'Story two off.',
        });
    });
    test('ignores utility sections entirely when building playlist items', () => {
        const playlist = buildPlaylistFromSections([
            createUtilitySection('GENERIC IN', 'GENERIC'),
            createUtilitySection('TEASE OSCAR', 'TEASE'),
            createUtilitySection('METEO-INTRO', 'METEO'),
            createStorySection('MD STORY THREE', 'INTRO', 'Only story intro.'),
        ]);
        expect(playlist).toHaveLength(1);
        expect(playlist[0].baseSlug).toBe('MD STORY THREE');
    });
    test('excludes unsupported stories without INTRO by default', () => {
        const playlist = buildPlaylistFromSections([
            createStorySection('MD BETA ONLY', 'BETA', 'Beta only item.'),
            createStorySection('MD FULL STORY', 'INTRO', 'Supported intro.'),
        ]);
        expect(playlist.map((item) => item.baseSlug)).toEqual(['MD FULL STORY']);
    });
    test('can include unsupported stories when service rules request it', () => {
        const playlist = buildPlaylistFromSections([
            createStorySection('MD BETA ONLY', 'BETA', 'Beta only item.'),
            createStorySection('MD FULL STORY', 'INTRO', 'Supported intro.'),
        ], { unsupportedPolicy: 'include' });
        expect(playlist.map((item) => ({
            baseSlug: item.baseSlug,
            isSupported: item.isSupported,
        }))).toEqual([
            { baseSlug: 'MD BETA ONLY', isSupported: false },
            { baseSlug: 'MD FULL STORY', isSupported: true },
        ]);
    });
    test('is deterministic for repeated builds over the same parsed sections', () => {
        const sections = [
            createUtilitySection('HEADLINES-BETA', 'HEADLINES'),
            createStorySection('MD STORY ONE', 'INTRO', 'Story one intro.'),
            createStorySection('MD STORY ONE', 'BETA', 'Story one beta.'),
        ];
        expect(buildPlaylistFromSections(sections)).toEqual(buildPlaylistFromSections(sections));
    });
});
