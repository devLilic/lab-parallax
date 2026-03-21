import { describe, expect, test } from 'vitest'
import { labMetadata } from '@shared/config/lab-metadata'

describe('labMetadata', () => {
  test('describes the current foundation phase', () => {
    expect(labMetadata).toEqual({
      name: 'Lab Parallax',
      phase: 0,
      phaseLabel: 'Phase 0 Foundation',
    })
  })
})
