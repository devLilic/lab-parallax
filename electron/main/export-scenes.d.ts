import { BrowserWindow } from 'electron';
import type { EditableProject } from '../../src/domains/scene';
import { type ExportJob } from '../../src/domains/export';
export type ExportJobUpdate = ExportJob;
export declare function exportSelectedScenes(options: {
    project: EditableProject;
    selectedSceneIds: string[];
    win: BrowserWindow | null;
}): Promise<ExportJob[]>;
