import type { ImportedRundownFile, ParsedStorySection } from '../model/types'
import { stripHtmlTags } from '@shared/utils/strip-html-tags'
import { normalizeWhitespace } from '@shared/utils/normalize-whitespace'
import { classifySectionKind } from './classify-section-kind'
import { extractBaseSlug } from './extract-base-slug'
import { extractEnpsParagraphs } from './extract-enps-paragraphs'

type SectionMatch = {
  anchorName: string
  heading: string
  startIndex: number
  markupStartIndex: number
}

const SECTION_START_PATTERN =
  /<A\s+NAME\s*=\s*("?)([^">\r\n]+)\1\s*>\s*[\r\n\s]*<H3\b[^>]*>[\s\S]*?<\/H3>/gi

function extractTitle(html: string): string {
  const titleMatch = html.match(/<TITLE>([\s\S]*?)<\/TITLE>/i)
  if (titleMatch) {
    return titleMatch[1].trim()
  }

  const h2Match = html.match(/<H2>([\s\S]*?)<\/H2>/i)
  return h2Match ? normalizeWhitespace(stripHtmlTags(h2Match[1])) : ''
}

function extractSectionMatches(html: string): SectionMatch[] {
  const matches: SectionMatch[] = []

  for (const match of html.matchAll(SECTION_START_PATTERN)) {
    const fullMatch = match[0]
    const anchorName = match[2].trim()
    const headingMatch = fullMatch.match(/<H3\b[^>]*>([\s\S]*?)<\/H3>/i)
    const heading = headingMatch ? stripHtmlTags(headingMatch[1]).trim() : anchorName

    if (!anchorName || anchorName === 'StoryIndex') {
      continue
    }

    matches.push({
      anchorName,
      heading,
      startIndex: match.index ?? 0,
      markupStartIndex: (match.index ?? 0) + fullMatch.length,
    })
  }

  return matches
}

function buildSection(html: string, matches: SectionMatch[], index: number): ParsedStorySection {
  const current = matches[index]
  const next = matches[index + 1]
  const sectionMarkup = html.slice(current.markupStartIndex, next?.startIndex ?? html.length)
  const paragraphs = extractEnpsParagraphs(sectionMarkup)

  return {
    anchorName: current.anchorName,
    heading: current.heading,
    baseSlug: extractBaseSlug(current.heading),
    kind: classifySectionKind(current.heading),
    paragraphs,
    text: paragraphs.join('\n'),
  }
}

export function parseEnpsHtml(html: string): ImportedRundownFile {
  const matches = extractSectionMatches(html)

  return {
    title: extractTitle(html),
    sections: matches.map((_, index) => buildSection(html, matches, index)),
  }
}
