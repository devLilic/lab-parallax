import type { ImportedRundownFile } from '@domains/rundown';
import type { PlaylistItem } from '@domains/playlist';
export type PlaylistStoreState = {
    importedRundown: ImportedRundownFile | null;
    playlist: PlaylistItem[];
    activeItemId: string | null;
    isDirty: boolean;
};
export declare function createPlaylistStoreState(): PlaylistStoreState;
export declare function importRundownIntoPlaylistStore(_state: PlaylistStoreState, payload: {
    rundown: ImportedRundownFile;
    playlist: PlaylistItem[];
}): PlaylistStoreState;
export declare function selectActivePlaylistItem(state: PlaylistStoreState, baseSlug: string): PlaylistStoreState;
export declare function updateEditablePlaylistTitle(state: PlaylistStoreState, payload: {
    baseSlug: string;
    value: string;
}): PlaylistStoreState;
export declare function updateEditablePlaylistIntro(state: PlaylistStoreState, payload: {
    baseSlug: string;
    value: string;
}): PlaylistStoreState;
