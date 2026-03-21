import type { ParsedStorySection } from '@domains/rundown';
export type PlaylistItemSourceMap = {
    intro?: ParsedStorySection;
    beta?: ParsedStorySection;
    off?: ParsedStorySection;
    live?: ParsedStorySection;
    snc?: ParsedStorySection;
};
export type PlaylistItem = {
    baseSlug: string;
    sourceOrder: number;
    title: string;
    originalTitle: string;
    editableTitle: string;
    originalIntro: string;
    editableIntro: string;
    originalBeta: string;
    editableBeta: string;
    originalOff: string;
    editableOff: string;
    originalLive: string;
    editableLive: string;
    originalSnc: string;
    editableSnc: string;
    sources: PlaylistItemSourceMap;
    isSupported: boolean;
};
export type PlaylistUnsupportedPolicy = 'exclude' | 'include';
