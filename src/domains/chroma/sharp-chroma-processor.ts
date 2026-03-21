import path from 'node:path'
import sharp from 'sharp'
import {
  buildChromaFinalOutputName,
  buildChromaPreviewOutputName,
} from './chroma-output-naming'
import {
  mapChromaSettingsToPreviewParams,
  type ChromaFinalProcessor,
  type ChromaPreviewProcessor,
} from './chroma-preview-contract'
import {
  validateChromaKeySettings,
} from './chroma-settings'

type RgbaPixel = {
  r?: number
  g?: number
  b?: number
  alpha?: number
}

function clampChannelValue(value: number): number {
  return Math.min(Math.max(Math.round(value), 0), 255)
}

function shouldMakeTransparent(
  pixel: RgbaPixel,
  target: { r: number; g: number; b: number },
  threshold: number,
): boolean {
  const distance = Math.sqrt(
    ((pixel.r ?? 0) - target.r) ** 2
    + ((pixel.g ?? 0) - target.g) ** 2
    + ((pixel.b ?? 0) - target.b) ** 2,
  )
  const normalizedDistance = distance / Math.sqrt(255 ** 2 * 3)

  return normalizedDistance <= threshold
}

function suppressSpill(
  pixel: RgbaPixel,
  spillSuppression: number,
): RgbaPixel {
  return {
    ...pixel,
    g: clampChannelValue((pixel.g ?? 0) * (1 - spillSuppression)),
  }
}

async function processChromaImage(
  sourcePath: string,
  outputPath: string,
  settingsInput: Parameters<typeof validateChromaKeySettings>[0],
): Promise<void> {
  const settings = validateChromaKeySettings(settingsInput)
  const previewParams = mapChromaSettingsToPreviewParams(settings)

  if (!previewParams.enabled) {
    await sharp(sourcePath).png().toFile(outputPath)
    return
  }

  await sharp(sourcePath)
    .ensureAlpha()
    .png()
    .recomb([
      [1, 0, 0],
      [0, 1 - previewParams.spillSuppression, 0],
      [0, 0, 1],
    ])
    .threshold(Math.max(1, Math.round(previewParams.threshold * 255)))
    .toColorspace('srgb')
    .toBuffer({ resolveWithObject: true })
    .then(async ({ data, info }: { data: Buffer; info: { width: number; height: number; channels: number } }) => {
      const processed = await sharp(data, {
        raw: {
          width: info.width,
          height: info.height,
          channels: 4,
        },
      })
        .ensureAlpha()
        .png()
        .toBuffer({ resolveWithObject: true })

      const channels = 4
      const mutable = Buffer.from(processed.data)

      for (let index = 0; index < mutable.length; index += channels) {
        const pixel = {
          r: mutable[index] ?? 0,
          g: mutable[index + 1] ?? 0,
          b: mutable[index + 2] ?? 0,
          alpha: mutable[index + 3] ?? 255,
        }

        const softenedPixel = suppressSpill(pixel, previewParams.spillSuppression)
        mutable[index] = softenedPixel.r ?? 0
        mutable[index + 1] = softenedPixel.g ?? 0
        mutable[index + 2] = softenedPixel.b ?? 0

        if (shouldMakeTransparent(softenedPixel, previewParams.keyColor, previewParams.threshold)) {
          mutable[index + 3] = clampChannelValue(
            (1 - Math.min(previewParams.feather, 1)) * 255,
          )
        }
      }

      await sharp(mutable, {
        raw: {
          width: processed.info.width,
          height: processed.info.height,
          channels,
        },
      })
        .png()
        .toFile(outputPath)
    })
}

export function createSharpChromaPreviewProcessor(): ChromaPreviewProcessor {
  return {
    async generatePreview(input) {
      const settings = validateChromaKeySettings(input.settings)
      const outputPath = path.join(
        input.outputDirectory,
        buildChromaPreviewOutputName(input.sourcePath),
      )

      await processChromaImage(input.sourcePath, outputPath, settings)

      return {
        outputPath: outputPath.replaceAll('\\', '/'),
        kind: 'preview',
        appliedSettings: settings,
      }
    },
  }
}

export function createSharpChromaFinalProcessor(): ChromaFinalProcessor {
  return {
    async generateFinal(input) {
      const settings = validateChromaKeySettings(input.settings)
      const outputPath = path.join(
        input.outputDirectory,
        buildChromaFinalOutputName(input.sourcePath),
      )

      await processChromaImage(input.sourcePath, outputPath, settings)

      return {
        outputPath: outputPath.replaceAll('\\', '/'),
        kind: 'final',
        appliedSettings: settings,
      }
    },
  }
}
