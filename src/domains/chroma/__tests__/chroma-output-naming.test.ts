import { describe, expect, test } from 'vitest'
import {
  buildChromaFinalOutputName,
  buildChromaPreviewOutputName,
} from '../chroma-output-naming'

describe('chroma output naming', () => {
  test('builds a deterministic preview output name from a source asset path', () => {
    expect(buildChromaPreviewOutputName('C:/Projects/lab-parallax/assets/anchor plate.png')).toBe(
      'anchor-plate.chroma-preview.png',
    )
  })

  test('builds a deterministic final output name from a source asset path', () => {
    expect(buildChromaFinalOutputName('C:/Projects/lab-parallax/assets/anchor plate.png')).toBe(
      'anchor-plate.chroma-final.png',
    )
  })

  test('normalizes awkward source names safely', () => {
    expect(buildChromaPreviewOutputName('C:/Projects/lab-parallax/assets/__ANCHOR___TAKE 01.PNG')).toBe(
      'anchor-take-01.chroma-preview.png',
    )
  })
})
