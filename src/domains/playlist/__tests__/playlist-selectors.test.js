import { describe, expect, test } from 'vitest';
import { selectActivePlaylistItemDetail, selectPlaylistItemByBaseSlug, } from '../selectors';
function createPlaylistItem(baseSlug, overrides = {}) {
    return {
        baseSlug,
        sourceOrder: 0,
        title: `${baseSlug} title`,
        originalTitle: `${baseSlug} title`,
        editableTitle: `${baseSlug} title`,
        originalIntro: `${baseSlug} intro`,
        editableIntro: `${baseSlug} intro`,
        originalBeta: '',
        editableBeta: '',
        originalOff: '',
        editableOff: '',
        originalLive: '',
        editableLive: '',
        originalSnc: '',
        editableSnc: '',
        sources: {
            intro: {
                anchorName: `${baseSlug}-INTRO`,
                heading: `${baseSlug}-INTRO`,
                baseSlug,
                kind: { family: 'story', variant: 'INTRO', isStory: true, isUtility: false },
                paragraphs: [`${baseSlug} intro`],
                text: `${baseSlug} intro`,
            },
        },
        isSupported: true,
        ...overrides,
    };
}
function createState(overrides = {}) {
    return {
        importedRundown: null,
        playlist: [
            createPlaylistItem('MD STORY ONE'),
            createPlaylistItem('MD STORY TWO', {
                editableTitle: 'Edited title',
                editableIntro: 'Edited intro',
            }),
        ],
        activeItemId: 'MD STORY TWO',
        isDirty: true,
        ...overrides,
    };
}
describe('playlist selectors', () => {
    test('selects an item by base slug from the playlist', () => {
        const state = createState();
        expect(selectPlaylistItemByBaseSlug(state.playlist, 'MD STORY ONE')?.baseSlug).toBe('MD STORY ONE');
        expect(selectPlaylistItemByBaseSlug(state.playlist, 'MISSING STORY')).toBeNull();
        expect(selectPlaylistItemByBaseSlug(state.playlist, null)).toBeNull();
    });
    test('returns active item detail view data including original and editable fields', () => {
        const detail = selectActivePlaylistItemDetail(createState());
        expect(detail).toMatchObject({
            originalTitle: 'MD STORY TWO title',
            editableTitle: 'Edited title',
            originalIntro: 'MD STORY TWO intro',
            editableIntro: 'Edited intro',
            isDirty: true,
            item: {
                baseSlug: 'MD STORY TWO',
            },
            sourceSections: {
                intro: {
                    heading: 'MD STORY TWO-INTRO',
                },
            },
        });
    });
    test('returns an empty detail payload when there is no active item', () => {
        const detail = selectActivePlaylistItemDetail(createState({
            activeItemId: null,
            isDirty: false,
        }));
        expect(detail).toEqual({
            item: null,
            sourceSections: null,
            originalTitle: '',
            editableTitle: '',
            originalIntro: '',
            editableIntro: '',
            isDirty: false,
        });
    });
    test('is deterministic for repeated calls over the same state', () => {
        const state = createState();
        expect(selectActivePlaylistItemDetail(state)).toEqual(selectActivePlaylistItemDetail(state));
    });
});
