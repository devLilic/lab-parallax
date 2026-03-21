import type { ParallaxScene } from '@domains/scene';
import type { ExportState } from './model';
export declare function createExportState(): ExportState;
export declare function setExportSelection(state: ExportState, selectedSceneIds: string[]): ExportState;
export declare function selectExportScenes(scenes: ParallaxScene[], state: ExportState): ParallaxScene[];
export declare function startExportRun(state: ExportState): ExportState;
export declare function finishExportRun(state: ExportState): ExportState;
export declare function failExportRun(state: ExportState, errorMessage: string): ExportState;
