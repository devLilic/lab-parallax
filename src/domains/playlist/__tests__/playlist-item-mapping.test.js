import { describe, expect, test } from 'vitest';
import { mapStorySectionsToPlaylistItem } from '../map-story-sections-to-playlist-item';
function createSection(heading, variant, text) {
    return {
        anchorName: heading,
        heading,
        baseSlug: 'MD NISTRU',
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
describe('mapStorySectionsToPlaylistItem', () => {
    test('maps INTRO as the primary editable intro source and attaches other section variants when present', () => {
        const item = mapStorySectionsToPlaylistItem([
            createSection('MD NISTRU-INTRO', 'INTRO', 'Intro lead from anchor intro.'),
            createSection('MD NISTRU-BETA', 'BETA', 'Beta body from package.'),
            createSection('MD NISTRU-OFF', 'OFF', 'Off copy from alternate script.'),
            createSection('MD NISTRU-LIVE', 'LIVE', 'Live toss from presenter.'),
            createSection('MD NISTRU-SNC', 'SNC', 'Sync block from interview.'),
        ], 4);
        expect(item).toMatchObject({
            baseSlug: 'MD NISTRU',
            sourceOrder: 4,
            isSupported: true,
            originalIntro: 'Intro lead from anchor intro.',
            editableIntro: 'Intro lead from anchor intro.',
            originalBeta: 'Beta body from package.',
            editableBeta: 'Beta body from package.',
            originalOff: 'Off copy from alternate script.',
            editableOff: 'Off copy from alternate script.',
            originalLive: 'Live toss from presenter.',
            editableLive: 'Live toss from presenter.',
            originalSnc: 'Sync block from interview.',
            editableSnc: 'Sync block from interview.',
        });
        expect(item.sources).toMatchObject({
            intro: { heading: 'MD NISTRU-INTRO' },
            beta: { heading: 'MD NISTRU-BETA' },
            off: { heading: 'MD NISTRU-OFF' },
            live: { heading: 'MD NISTRU-LIVE' },
            snc: { heading: 'MD NISTRU-SNC' },
        });
    });
    test('derives the title from the best available source in a deterministic order', () => {
        const withIntro = mapStorySectionsToPlaylistItem([
            createSection('MD NISTRU-INTRO', 'INTRO', 'Intro lead wins when present.'),
            createSection('MD NISTRU-BETA', 'BETA', 'Beta fallback should not win here.'),
        ]);
        const withoutIntro = mapStorySectionsToPlaylistItem([
            createSection('MD NISTRU-BETA', 'BETA', 'Beta fallback wins if intro is missing.'),
            createSection('MD NISTRU-OFF', 'OFF', 'Off is lower priority than beta.'),
        ]);
        expect(withIntro.title).toBe('Intro lead wins when present.');
        expect(withIntro.originalTitle).toBe('Intro lead wins when present.');
        expect(withIntro.editableTitle).toBe('Intro lead wins when present.');
        expect(withoutIntro.title).toBe('Beta fallback wins if intro is missing.');
        expect(withoutIntro.originalTitle).toBe('Beta fallback wins if intro is missing.');
        expect(withoutIntro.editableTitle).toBe('Beta fallback wins if intro is missing.');
    });
    test('marks items without INTRO as unsupported while still representing original and editable fields', () => {
        const item = mapStorySectionsToPlaylistItem([
            createSection('MD NISTRU-BETA', 'BETA', 'Beta only story.'),
            createSection('MD NISTRU-SNC', 'SNC', 'Sync only support.'),
        ], 2);
        expect(item.isSupported).toBe(false);
        expect(item.originalIntro).toBe('');
        expect(item.editableIntro).toBe('');
        expect(item.originalBeta).toBe('Beta only story.');
        expect(item.editableBeta).toBe('Beta only story.');
        expect(item.originalSnc).toBe('Sync only support.');
        expect(item.editableSnc).toBe('Sync only support.');
    });
    test('is deterministic for repeated calls over the same grouped sections', () => {
        const sections = [
            createSection('MD NISTRU-INTRO', 'INTRO', 'Stable intro.'),
            createSection('MD NISTRU-BETA', 'BETA', 'Stable beta.'),
        ];
        expect(mapStorySectionsToPlaylistItem(sections, 1)).toEqual(mapStorySectionsToPlaylistItem(sections, 1));
    });
});
