export type ParsedStorySectionVariant = 'INTRO' | 'BETA' | 'OFF' | 'LIVE' | 'SNC' | 'HEADLINES' | 'TEASE' | 'GENERIC' | 'METEO' | 'PA' | 'UNKNOWN';
export type ParsedStorySectionFamily = 'story' | 'utility';
export type ParsedStorySectionKind = {
    family: ParsedStorySectionFamily;
    variant: ParsedStorySectionVariant;
    isStory: boolean;
    isUtility: boolean;
};
export type ParsedStorySection = {
    anchorName: string;
    heading: string;
    baseSlug: string;
    kind: ParsedStorySectionKind;
    paragraphs: string[];
    text: string;
};
export type ImportedRundownFile = {
    title: string;
    sections: ParsedStorySection[];
};
