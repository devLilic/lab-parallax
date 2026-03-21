import { describe, expect, test } from 'vitest';
import { createExportState, selectExportScenes, setExportSelection, startExportRun, finishExportRun, failExportRun, } from '../export-selection';
function createScenes() {
    return [
        {
            id: 'MD STORY ONE',
            title: 'Story One',
            sourceItemId: 'MD STORY ONE',
            layers: [
                { name: 'background', prompt: '', assetPath: '', movement: { format: 'parallax-motion-v1', version: 1, timeline: [] } },
                { name: 'main', prompt: '', assetPath: '', movement: { format: 'parallax-motion-v1', version: 1, timeline: [] } },
                { name: 'details', prompt: '', assetPath: '', movement: { format: 'parallax-motion-v1', version: 1, timeline: [] } },
            ],
        },
        {
            id: 'MD STORY TWO',
            title: 'Story Two',
            sourceItemId: 'MD STORY TWO',
            layers: [
                { name: 'background', prompt: '', assetPath: '', movement: { format: 'parallax-motion-v1', version: 1, timeline: [] } },
                { name: 'main', prompt: '', assetPath: '', movement: { format: 'parallax-motion-v1', version: 1, timeline: [] } },
                { name: 'details', prompt: '', assetPath: '', movement: { format: 'parallax-motion-v1', version: 1, timeline: [] } },
            ],
        },
    ];
}
describe('export selection', () => {
    test('selects only scenes explicitly marked for export in source order', () => {
        const scenes = createScenes();
        const state = setExportSelection(createExportState(), ['MD STORY TWO']);
        expect(selectExportScenes(scenes, state)).toEqual([scenes[1]]);
    });
    test('tracks deterministic export status transitions', () => {
        const initial = createExportState();
        expect(startExportRun(initial)).toEqual({
            selectedSceneIds: [],
            status: 'running',
            errorMessage: null,
        });
        expect(finishExportRun(startExportRun(initial))).toEqual({
            selectedSceneIds: [],
            status: 'completed',
            errorMessage: null,
        });
        expect(failExportRun(startExportRun(initial), 'Render failed')).toEqual({
            selectedSceneIds: [],
            status: 'failed',
            errorMessage: 'Render failed',
        });
    });
    test('is deterministic for repeated selection updates', () => {
        const state = createExportState();
        const selection = ['MD STORY ONE', 'MD STORY TWO'];
        expect(setExportSelection(state, selection)).toEqual(setExportSelection(state, selection));
    });
});
