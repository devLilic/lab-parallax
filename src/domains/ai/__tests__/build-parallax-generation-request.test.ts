import { describe, expect, test } from 'vitest'
import type { PlaylistItem } from '@domains/playlist'
import { buildParallaxGenerationRequest } from '../build-parallax-generation-request'

function createPlaylistItem(overrides: Partial<PlaylistItem> = {}): PlaylistItem {
  return {
    baseSlug: 'MD STORY ONE',
    sourceOrder: 0,
    title: 'Original title',
    originalTitle: 'Original title',
    editableTitle: 'Edited title',
    originalIntro: 'Original intro',
    editableIntro: 'Edited intro',
    originalBeta: '',
    editableBeta: '',
    originalOff: '',
    editableOff: '',
    originalLive: '',
    editableLive: '',
    originalSnc: '',
    editableSnc: '',
    sources: {},
    isSupported: true,
    ...overrides,
  }
}

describe('buildParallaxGenerationRequest', () => {
  test('builds a generation request from playlist editable fields', () => {
    expect(buildParallaxGenerationRequest(createPlaylistItem())).toEqual({
      itemId: 'MD STORY ONE',
      title: 'Edited title',
      intro: 'Edited intro',
      format: 'parallax-motion-v1',
      layers: ['background', 'main', 'details'],
    })
  })

  test('falls back to original values when editable fields are blank', () => {
    expect(buildParallaxGenerationRequest(createPlaylistItem({
      editableTitle: '   ',
      editableIntro: '',
    }))).toEqual({
      itemId: 'MD STORY ONE',
      title: 'Original title',
      intro: 'Original intro',
      format: 'parallax-motion-v1',
      layers: ['background', 'main', 'details'],
    })
  })

  test('always enforces exactly the three supported layer outputs in stable order', () => {
    const request = buildParallaxGenerationRequest(createPlaylistItem())

    expect(request.layers).toEqual(['background', 'main', 'details'])
    expect(request.layers).toHaveLength(3)
  })

  test('is deterministic for repeated calls over the same item', () => {
    const item = createPlaylistItem()

    expect(buildParallaxGenerationRequest(item)).toEqual(
      buildParallaxGenerationRequest(item),
    )
  })
})
