/// <reference types="vite/client" />

import type {
  ChromaFinalResult,
  ChromaKeySettings,
  ChromaPreviewResult,
} from '@domains/chroma/model'
import type { ExportJob } from '@domains/export/model'
import type { EditableProject } from '@domains/scene/model'

declare global {
  type LabParallaxApi = {
    ping: () => Promise<string>
    processChromaPreview: (input: {
      sourcePath: string
      settings: ChromaKeySettings
    }) => Promise<ChromaPreviewResult>
    processChromaFinal: (input: {
      sourcePath: string
      settings: ChromaKeySettings
    }) => Promise<ChromaFinalResult>
    exportSelectedScenes: (input: {
      project: EditableProject
      selectedSceneIds: string[]
    }) => Promise<ExportJob[]>
    onMainStatus: (listener: (message: string) => void) => () => void
    onExportJobStatus: (listener: (job: ExportJob) => void) => () => void
  }

  interface Window {
    labParallax?: LabParallaxApi
  }
}

export {}
