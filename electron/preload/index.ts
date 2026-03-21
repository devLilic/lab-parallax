import { contextBridge, ipcRenderer } from 'electron'
import type { ChromaKeySettings } from '../../src/domains/chroma'
import type { ExportJob } from '../../src/domains/export'
import type { EditableProject } from '../../src/domains/scene'

contextBridge.exposeInMainWorld('labParallax', {
  ping: () => ipcRenderer.invoke('lab:ping'),
  processChromaPreview: (input: {
    sourcePath: string
    settings: ChromaKeySettings
  }) => ipcRenderer.invoke('lab:process-chroma-preview', input),
  processChromaFinal: (input: {
    sourcePath: string
    settings: ChromaKeySettings
  }) => ipcRenderer.invoke('lab:process-chroma-final', input),
  exportSelectedScenes: (input: {
    project: EditableProject
    selectedSceneIds: string[]
  }) => ipcRenderer.invoke('lab:export-selected-scenes', input),
  onMainStatus: (listener: (message: string) => void) => {
    const wrappedListener = (_event: Electron.IpcRendererEvent, message: string) => {
      listener(message)
    }

    ipcRenderer.on('lab:main-status', wrappedListener)

    return () => {
      ipcRenderer.off('lab:main-status', wrappedListener)
    }
  },
  onExportJobStatus: (listener: (job: ExportJob) => void) => {
    const wrappedListener = (_event: Electron.IpcRendererEvent, job: ExportJob) => {
      listener(job)
    }

    ipcRenderer.on('lab:export-job-status', wrappedListener)

    return () => {
      ipcRenderer.off('lab:export-job-status', wrappedListener)
    }
  },
})
