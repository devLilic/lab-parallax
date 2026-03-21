import type { AiProviderId, AiSuggestionRequest, AiSuggestionResult } from './model'
import { normalizeWhitespace } from '@shared/utils/normalize-whitespace'

export function validateAiSuggestionRequest(
  request: AiSuggestionRequest,
): AiSuggestionRequest {
  if (!request.itemId.trim()) {
    throw new Error('AI suggestion request requires an item id.')
  }

  if (!request.title.trim()) {
    throw new Error('AI suggestion request requires a title.')
  }

  if (!request.intro.trim()) {
    throw new Error('AI suggestion request requires an intro.')
  }

  return request
}

export function normalizeAiSuggestionResult(
  provider: AiProviderId,
  result: Partial<AiSuggestionResult>,
): AiSuggestionResult {
  return {
    provider,
    title: result.title ? normalizeWhitespace(result.title) : '',
    intro: result.intro ? normalizeWhitespace(result.intro) : '',
  }
}
