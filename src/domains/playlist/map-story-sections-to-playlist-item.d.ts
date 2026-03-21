import type { PlaylistItem } from './model';
import type { ParsedStorySection } from '@domains/rundown';
export declare function mapStorySectionsToPlaylistItem(sections: ParsedStorySection[], sourceOrder?: number): PlaylistItem;
