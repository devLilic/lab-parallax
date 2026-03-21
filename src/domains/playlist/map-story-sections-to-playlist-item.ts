import type { PlaylistItem } from './model'
import type { ParsedStorySection } from '@domains/rundown'
import { groupSectionsByVariant, selectPlaylistTitle } from './playlist-rules'

export function mapStorySectionsToPlaylistItem(
  sections: ParsedStorySection[],
  sourceOrder = 0,
): PlaylistItem {
  const [firstSection] = sections
  const sources = groupSectionsByVariant(sections)
  const title = selectPlaylistTitle(sources)

  return {
    baseSlug: firstSection?.baseSlug ?? '',
    sourceOrder,
    title,
    originalTitle: title,
    editableTitle: title,
    originalIntro: sources.intro?.text ?? '',
    editableIntro: sources.intro?.text ?? '',
    originalBeta: sources.beta?.text ?? '',
    editableBeta: sources.beta?.text ?? '',
    originalOff: sources.off?.text ?? '',
    editableOff: sources.off?.text ?? '',
    originalLive: sources.live?.text ?? '',
    editableLive: sources.live?.text ?? '',
    originalSnc: sources.snc?.text ?? '',
    editableSnc: sources.snc?.text ?? '',
    sources,
    isSupported: Boolean(sources.intro),
  }
}
