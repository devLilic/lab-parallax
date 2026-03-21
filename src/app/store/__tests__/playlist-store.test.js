import { describe, expect, test } from 'vitest';
import { createPlaylistStoreState, importRundownIntoPlaylistStore, selectActivePlaylistItem, updateEditablePlaylistIntro, updateEditablePlaylistTitle, } from '../playlist-store';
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
        sources: {},
        isSupported: true,
        ...overrides,
    };
}
function createImportedRundown(title = 'TELEJURNAL 1900') {
    return {
        title,
        sections: [],
    };
}
describe('playlist store state transforms', () => {
    test('imports rundown and playlist into store, resetting dirty state and selecting the first playlist item', () => {
        const initial = createPlaylistStoreState();
        const playlist = [
            createPlaylistItem('MD STORY ONE'),
            createPlaylistItem('MD STORY TWO'),
        ];
        const state = importRundownIntoPlaylistStore(initial, {
            rundown: createImportedRundown(),
            playlist,
        });
        expect(state).toMatchObject({
            importedRundown: { title: 'TELEJURNAL 1900' },
            playlist,
            activeItemId: 'MD STORY ONE',
            isDirty: false,
        });
    });
    test('can select another active playlist item without mutating playlist content', () => {
        const loaded = importRundownIntoPlaylistStore(createPlaylistStoreState(), {
            rundown: createImportedRundown(),
            playlist: [
                createPlaylistItem('MD STORY ONE'),
                createPlaylistItem('MD STORY TWO'),
            ],
        });
        const state = selectActivePlaylistItem(loaded, 'MD STORY TWO');
        expect(state.activeItemId).toBe('MD STORY TWO');
        expect(state.playlist).toEqual(loaded.playlist);
        expect(state.isDirty).toBe(false);
    });
    test('updates editable title for the targeted item and marks the store dirty when changed', () => {
        const loaded = importRundownIntoPlaylistStore(createPlaylistStoreState(), {
            rundown: createImportedRundown(),
            playlist: [
                createPlaylistItem('MD STORY ONE'),
                createPlaylistItem('MD STORY TWO'),
            ],
        });
        const state = updateEditablePlaylistTitle(loaded, {
            baseSlug: 'MD STORY TWO',
            value: 'Updated title',
        });
        expect(state.isDirty).toBe(true);
        expect(state.playlist.find((item) => item.baseSlug === 'MD STORY ONE')?.editableTitle).toBe('MD STORY ONE title');
        expect(state.playlist.find((item) => item.baseSlug === 'MD STORY TWO')).toMatchObject({
            originalTitle: 'MD STORY TWO title',
            editableTitle: 'Updated title',
        });
    });
    test('updates editable intro for the targeted item and keeps original intro intact', () => {
        const loaded = importRundownIntoPlaylistStore(createPlaylistStoreState(), {
            rundown: createImportedRundown(),
            playlist: [createPlaylistItem('MD STORY ONE')],
        });
        const state = updateEditablePlaylistIntro(loaded, {
            baseSlug: 'MD STORY ONE',
            value: 'Updated intro',
        });
        expect(state.isDirty).toBe(true);
        expect(state.playlist[0]).toMatchObject({
            originalIntro: 'MD STORY ONE intro',
            editableIntro: 'Updated intro',
        });
    });
    test('stays clean when editable values are set to the same value and remains deterministic', () => {
        const loaded = importRundownIntoPlaylistStore(createPlaylistStoreState(), {
            rundown: createImportedRundown(),
            playlist: [createPlaylistItem('MD STORY ONE')],
        });
        const first = updateEditablePlaylistTitle(loaded, {
            baseSlug: 'MD STORY ONE',
            value: 'MD STORY ONE title',
        });
        const second = updateEditablePlaylistTitle(loaded, {
            baseSlug: 'MD STORY ONE',
            value: 'MD STORY ONE title',
        });
        expect(first).toEqual(second);
        expect(first.isDirty).toBe(false);
    });
});
