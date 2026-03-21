import fs from 'node:fs/promises'
import path from 'node:path'
import { app } from 'electron'
import type { ChromaKeySettings } from '../../src/domains/chroma'
import {
  createSharpChromaFinalProcessor,
  createSharpChromaPreviewProcessor,
  validateChromaKeySettings,
} from '../../src/domains/chroma'

function getChromaOutputDirectory(kind: 'preview' | 'final'): string {
  return path.join(app.getPath('temp'), 'lab-parallax', `chroma-${kind}`)
}

async function ensureOutputDirectory(kind: 'preview' | 'final'): Promise<string> {
  const outputDirectory = getChromaOutputDirectory(kind)
  await fs.mkdir(outputDirectory, { recursive: true })
  return outputDirectory
}

export async function processChromaPreview(input: {
  sourcePath: string
  settings: ChromaKeySettings
}) {
  const outputDirectory = await ensureOutputDirectory('preview')
  const processor = createSharpChromaPreviewProcessor()

  return processor.generatePreview({
    sourcePath: input.sourcePath,
    outputDirectory,
    settings: validateChromaKeySettings(input.settings),
  })
}

export async function processChromaFinal(input: {
  sourcePath: string
  settings: ChromaKeySettings
}) {
  const outputDirectory = await ensureOutputDirectory('final')
  const processor = createSharpChromaFinalProcessor()

  return processor.generateFinal({
    sourcePath: input.sourcePath,
    outputDirectory,
    settings: validateChromaKeySettings(input.settings),
  })
}
