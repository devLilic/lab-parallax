const TITLE_SOURCE_PRIORITY = [
    'intro',
    'beta',
    'off',
    'live',
    'snc',
];
export function groupSectionsByVariant(sections) {
    const grouped = {};
    for (const section of sections) {
        switch (section.kind.variant) {
            case 'INTRO':
                grouped.intro ??= section;
                break;
            case 'BETA':
                grouped.beta ??= section;
                break;
            case 'OFF':
                grouped.off ??= section;
                break;
            case 'LIVE':
                grouped.live ??= section;
                break;
            case 'SNC':
                grouped.snc ??= section;
                break;
            default:
                break;
        }
    }
    return grouped;
}
export function selectPlaylistTitle(sources) {
    for (const key of TITLE_SOURCE_PRIORITY) {
        const candidate = sources[key]?.text ?? '';
        if (candidate) {
            return candidate;
        }
    }
    return '';
}
