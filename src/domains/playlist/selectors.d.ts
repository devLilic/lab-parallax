import type { PlaylistItem } from './model';
import type { PlaylistStoreState } from '@app/store/playlist-store';
export type ActivePlaylistItemDetail = {
    item: PlaylistItem | null;
    sourceSections: PlaylistItem['sources'] | null;
    originalTitle: string;
    editableTitle: string;
    originalIntro: string;
    editableIntro: string;
    isDirty: boolean;
};
export declare function selectPlaylistItemByBaseSlug(playlist: PlaylistItem[], baseSlug: string | null): PlaylistItem | null;
export declare function selectActivePlaylistItemDetail(state: PlaylistStoreState): ActivePlaylistItemDetail;
