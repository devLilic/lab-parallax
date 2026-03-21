import { describe, expect, test } from 'vitest'
import {
  resolveAssetReference,
  toRelativeAssetReference,
} from '../asset-reference-resolution'

describe('asset reference resolution', () => {
  test('converts an asset file path into a project-relative reference', () => {
    expect(toRelativeAssetReference(
      'C:/Projects/lab-parallax/projects/demo/project.lab.json',
      'C:/Projects/lab-parallax/projects/demo/assets/backgrounds/skyline.png',
    )).toBe('assets/backgrounds/skyline.png')
  })

  test('resolves a stored relative asset reference back to an absolute project-relative path', () => {
    expect(resolveAssetReference(
      'C:/Projects/lab-parallax/projects/demo/project.lab.json',
      'assets/backgrounds/skyline.png',
    )).toBe('C:/Projects/lab-parallax/projects/demo/assets/backgrounds/skyline.png')
  })

  test('keeps already-relative references normalized and deterministic', () => {
    expect(toRelativeAssetReference(
      'C:/Projects/lab-parallax/projects/demo/project.lab.json',
      'assets/backgrounds/skyline.png',
    )).toBe('assets/backgrounds/skyline.png')

    expect(resolveAssetReference(
      'C:/Projects/lab-parallax/projects/demo/project.lab.json',
      'assets/backgrounds/skyline.png',
    )).toBe(resolveAssetReference(
      'C:/Projects/lab-parallax/projects/demo/project.lab.json',
      'assets/backgrounds/skyline.png',
    ))
  })
})
