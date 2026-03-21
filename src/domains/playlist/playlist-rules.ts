import type { ParsedStorySection } from '@domains/rundown'
import type { PlaylistItemSourceMap } from './model'

const TITLE_SOURCE_PRIORITY: Array<keyof PlaylistItemSourceMap> = [
  'intro',
  'beta',
  'off',
  'live',
  'snc',
]

export function groupSectionsByVariant(sections: ParsedStorySection[]): PlaylistItemSourceMap {
  const grouped: PlaylistItemSourceMap = {}

  for (const section of sections) {
    switch (section.kind.variant) {
      case 'INTRO':
        grouped.intro ??= section
        break
      case 'BETA':
        grouped.beta ??= section
        break
      case 'OFF':
        grouped.off ??= section
        break
      case 'LIVE':
        grouped.live ??= section
        break
      case 'SNC':
        grouped.snc ??= section
        break
      default:
        break
    }
  }

  return grouped
}

export function selectPlaylistTitle(sources: PlaylistItemSourceMap): string {
  for (const key of TITLE_SOURCE_PRIORITY) {
    const candidate = sources[key]?.text ?? ''

    if (candidate) {
      return candidate
    }
  }

  return ''
}
