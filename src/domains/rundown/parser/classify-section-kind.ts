import type { ParsedStorySectionKind, ParsedStorySectionVariant } from '../model/types'
import { normalizeWhitespace } from '@shared/utils/normalize-whitespace'
import { STORY_SECTION_SUFFIXES, UTILITY_SECTION_PREFIXES } from './constants'

function createKind(family: 'story' | 'utility', variant: ParsedStorySectionVariant): ParsedStorySectionKind {
  return {
    family,
    variant,
    isStory: family === 'story',
    isUtility: family === 'utility',
  }
}

export function classifySectionKind(heading: string): ParsedStorySectionKind {
  const normalizedHeading = normalizeWhitespace(heading).toUpperCase()

  if (normalizedHeading.startsWith(UTILITY_SECTION_PREFIXES.HEADLINES)) {
    return createKind('utility', 'HEADLINES')
  }

  if (normalizedHeading.startsWith(UTILITY_SECTION_PREFIXES.TEASE)) {
    return createKind('utility', 'TEASE')
  }

  if (normalizedHeading.startsWith(UTILITY_SECTION_PREFIXES.GENERIC)) {
    return createKind('utility', 'GENERIC')
  }

  if (normalizedHeading.startsWith(UTILITY_SECTION_PREFIXES.METEO)) {
    return createKind('utility', 'METEO')
  }

  if (normalizedHeading === 'PA' || normalizedHeading.startsWith('PA-')) {
    return createKind('utility', 'PA')
  }

  const suffixMatch = normalizedHeading.match(/-([A-Z]+)$/)
  const suffix = suffixMatch?.[1]

  if (suffix && STORY_SECTION_SUFFIXES.includes(suffix as (typeof STORY_SECTION_SUFFIXES)[number])) {
    return createKind('story', suffix as ParsedStorySectionVariant)
  }

  return createKind('story', 'UNKNOWN')
}
