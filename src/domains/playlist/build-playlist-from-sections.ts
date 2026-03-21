import type { ParsedStorySection } from '@domains/rundown'
import type { PlaylistItem, PlaylistUnsupportedPolicy } from './model'
import { mapStorySectionsToPlaylistItem } from './map-story-sections-to-playlist-item'

export type BuildPlaylistFromSectionsOptions = {
  unsupportedPolicy?: PlaylistUnsupportedPolicy
}

export function buildPlaylistFromSections(
  sections: ParsedStorySection[],
  options: BuildPlaylistFromSectionsOptions = {},
): PlaylistItem[] {
  const unsupportedPolicy = options.unsupportedPolicy ?? 'exclude'
  const storyGroups = new Map<string, { sourceOrder: number; sections: ParsedStorySection[] }>()

  sections.forEach((section, index) => {
    if (!section.kind.isStory) {
      return
    }

    const existing = storyGroups.get(section.baseSlug)

    if (existing) {
      existing.sections.push(section)
      return
    }

    storyGroups.set(section.baseSlug, {
      sourceOrder: index,
      sections: [section],
    })
  })

  const items = Array.from(storyGroups.values())
    .map((group) => mapStorySectionsToPlaylistItem(group.sections, group.sourceOrder))
    .sort((left, right) => left.sourceOrder - right.sourceOrder)

  if (unsupportedPolicy === 'include') {
    return items
  }

  return items.filter((item) => item.isSupported)
}
