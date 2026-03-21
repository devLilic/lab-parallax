import type { ParsedStorySection } from '@domains/rundown';
import type { PlaylistItem, PlaylistUnsupportedPolicy } from './model';
export type BuildPlaylistFromSectionsOptions = {
    unsupportedPolicy?: PlaylistUnsupportedPolicy;
};
export declare function buildPlaylistFromSections(sections: ParsedStorySection[], options?: BuildPlaylistFromSectionsOptions): PlaylistItem[];
