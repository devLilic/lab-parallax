import { mapStorySectionsToPlaylistItem } from './map-story-sections-to-playlist-item';
export function buildPlaylistFromSections(sections, options = {}) {
    const unsupportedPolicy = options.unsupportedPolicy ?? 'exclude';
    const storyGroups = new Map();
    sections.forEach((section, index) => {
        if (!section.kind.isStory) {
            return;
        }
        const existing = storyGroups.get(section.baseSlug);
        if (existing) {
            existing.sections.push(section);
            return;
        }
        storyGroups.set(section.baseSlug, {
            sourceOrder: index,
            sections: [section],
        });
    });
    const items = Array.from(storyGroups.values())
        .map((group) => mapStorySectionsToPlaylistItem(group.sections, group.sourceOrder))
        .sort((left, right) => left.sourceOrder - right.sourceOrder);
    if (unsupportedPolicy === 'include') {
        return items;
    }
    return items.filter((item) => item.isSupported);
}
