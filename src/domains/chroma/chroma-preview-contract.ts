import type {
  ChromaFinalResult,
  ChromaKeySettings,
  ChromaPreviewParams,
  ChromaPreviewResult,
} from './model'

export type ChromaPreviewProcessor = {
  generatePreview: (input: {
    sourcePath: string
    outputDirectory: string
    settings: ChromaKeySettings
  }) => Promise<ChromaPreviewResult>
}

export type ChromaFinalProcessor = {
  generateFinal: (input: {
    sourcePath: string
    outputDirectory: string
    settings: ChromaKeySettings
  }) => Promise<ChromaFinalResult>
}

function parseHexColorChannel(value: string): number {
  return Number.parseInt(value, 16)
}

export function mapChromaSettingsToPreviewParams(
  settings: ChromaKeySettings,
): ChromaPreviewParams {
  return {
    enabled: settings.enabled,
    keyColor: {
      r: parseHexColorChannel(settings.keyColor.slice(1, 3)),
      g: parseHexColorChannel(settings.keyColor.slice(3, 5)),
      b: parseHexColorChannel(settings.keyColor.slice(5, 7)),
    },
    threshold: settings.similarity,
    feather: settings.smoothness,
    spillSuppression: settings.spill,
  }
}
