import type { PlaylistItem } from '@domains/playlist'
import type { AiGenerationRequest } from './model'
import { normalizeWhitespace } from '@shared/utils/normalize-whitespace'

const FIXED_LAYERS: AiGenerationRequest['layers'] = ['background', 'main', 'details']

export function buildParallaxGenerationRequest(item: PlaylistItem): AiGenerationRequest {
  const title = normalizeWhitespace(item.editableTitle) || normalizeWhitespace(item.originalTitle)
  const intro = normalizeWhitespace(item.editableIntro) || normalizeWhitespace(item.originalIntro)

  return {
    itemId: item.baseSlug,
    title,
    intro,
    format: 'parallax-motion-v1',
    layers: [...FIXED_LAYERS],
  }
}
