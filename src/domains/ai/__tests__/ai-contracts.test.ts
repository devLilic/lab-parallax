import { describe, expect, test } from 'vitest'
import {
  normalizeAiSuggestionResult,
  validateAiSuggestionRequest,
} from '../ai-contracts'

describe('AI contracts', () => {
  test('accepts a valid suggestion request unchanged', () => {
    expect(validateAiSuggestionRequest({
      itemId: 'MD STORY ONE',
      title: 'Edited title',
      intro: 'Edited intro',
    })).toEqual({
      itemId: 'MD STORY ONE',
      title: 'Edited title',
      intro: 'Edited intro',
    })
  })

  test('rejects requests with missing required text fields', () => {
    expect(() => validateAiSuggestionRequest({
      itemId: '',
      title: 'Title',
      intro: 'Intro',
    })).toThrow(/item/i)

    expect(() => validateAiSuggestionRequest({
      itemId: 'MD STORY ONE',
      title: '',
      intro: 'Intro',
    })).toThrow(/title/i)
  })

  test('normalizes provider results into a stable application contract', () => {
    expect(normalizeAiSuggestionResult('openai', {
      title: '  Suggested title  ',
      intro: '  Suggested intro body.  ',
    })).toEqual({
      provider: 'openai',
      title: 'Suggested title',
      intro: 'Suggested intro body.',
    })
  })

  test('fills missing result fields with empty strings', () => {
    expect(normalizeAiSuggestionResult('mock', {})).toEqual({
      provider: 'mock',
      title: '',
      intro: '',
    })
  })

  test('is deterministic for repeated normalization of the same payload', () => {
    const payload = {
      title: '  Stable title  ',
      intro: ' Stable intro ',
    }

    expect(normalizeAiSuggestionResult('mock', payload)).toEqual(
      normalizeAiSuggestionResult('mock', payload),
    )
  })
})
