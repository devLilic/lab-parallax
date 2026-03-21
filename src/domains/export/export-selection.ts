import type { ParallaxScene } from '@domains/scene'
import type { ExportState } from './model'

export function createExportState(): ExportState {
  return {
    selectedSceneIds: [],
    status: 'idle',
    errorMessage: null,
  }
}

export function setExportSelection(
  state: ExportState,
  selectedSceneIds: string[],
): ExportState {
  return {
    ...state,
    selectedSceneIds: [...selectedSceneIds],
  }
}

export function selectExportScenes(
  scenes: ParallaxScene[],
  state: ExportState,
): ParallaxScene[] {
  return scenes.filter((scene) => state.selectedSceneIds.includes(scene.id))
}

export function startExportRun(state: ExportState): ExportState {
  return {
    ...state,
    status: 'running',
    errorMessage: null,
  }
}

export function finishExportRun(state: ExportState): ExportState {
  return {
    ...state,
    status: 'completed',
    errorMessage: null,
  }
}

export function failExportRun(
  state: ExportState,
  errorMessage: string,
): ExportState {
  return {
    ...state,
    status: 'failed',
    errorMessage,
  }
}
