import { describe, expect, it } from 'vitest';
import { createExportState, failExportRun, finishExportRun, setExportSelection, startExportRun, } from '@domains/export';
describe('export failure recovery', () => {
    it('preserves selection when an export run fails', () => {
        const selected = setExportSelection(createExportState(), ['SCENE-001', 'SCENE-003']);
        const running = startExportRun(selected);
        const failed = failExportRun(running, 'Renderer process crashed.');
        expect(failed).toEqual({
            selectedSceneIds: ['SCENE-001', 'SCENE-003'],
            status: 'failed',
            errorMessage: 'Renderer process crashed.',
        });
    });
    it('clears stale failure state when a retry starts', () => {
        const failed = failExportRun(setExportSelection(createExportState(), ['SCENE-002']), 'Disk full.');
        expect(startExportRun(failed)).toEqual({
            selectedSceneIds: ['SCENE-002'],
            status: 'running',
            errorMessage: null,
        });
    });
    it('finishes cleanly after a retry succeeds', () => {
        const failed = failExportRun(setExportSelection(createExportState(), ['SCENE-002']), 'Temporary ffmpeg error.');
        const retried = startExportRun(failed);
        const finished = finishExportRun(retried);
        expect(finished).toEqual({
            selectedSceneIds: ['SCENE-002'],
            status: 'completed',
            errorMessage: null,
        });
    });
});
