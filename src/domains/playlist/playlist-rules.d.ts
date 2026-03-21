import type { ParsedStorySection } from '@domains/rundown';
import type { PlaylistItemSourceMap } from './model';
export declare function groupSectionsByVariant(sections: ParsedStorySection[]): PlaylistItemSourceMap;
export declare function selectPlaylistTitle(sources: PlaylistItemSourceMap): string;
