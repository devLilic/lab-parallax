import { describe, expect, test } from 'vitest';
import { buildExportJobs } from '../build-export-jobs';
function createProject() {
    return {
        schemaVersion: 1,
        sourceFilePath: 'projects/demo/project.lab.json',
        playlist: [],
        scenes: [
            {
                id: 'MD STORY ONE',
                title: 'Story One',
                sourceItemId: 'MD STORY ONE',
                layers: [
                    { name: 'background', prompt: '', assetPath: 'assets/backgrounds/one.png', movement: { format: 'parallax-motion-v1', version: 1, timeline: [] } },
                    { name: 'main', prompt: '', assetPath: 'assets/main/one.png', movement: { format: 'parallax-motion-v1', version: 1, timeline: [] } },
                    { name: 'details', prompt: '', assetPath: 'assets/details/one.png', movement: { format: 'parallax-motion-v1', version: 1, timeline: [] } },
                ],
            },
            {
                id: 'MD STORY TWO',
                title: 'Story Two',
                sourceItemId: 'MD STORY TWO',
                layers: [
                    { name: 'background', prompt: '', assetPath: 'assets/backgrounds/two.png', movement: { format: 'parallax-motion-v1', version: 1, timeline: [] } },
                    { name: 'main', prompt: '', assetPath: 'assets/main/two.png', movement: { format: 'parallax-motion-v1', version: 1, timeline: [] } },
                    { name: 'details', prompt: '', assetPath: 'assets/details/two.png', movement: { format: 'parallax-motion-v1', version: 1, timeline: [] } },
                ],
            },
        ],
    };
}
describe('build export jobs', () => {
    test('builds jobs only for selected scenes', () => {
        expect(buildExportJobs(createProject(), {
            selectedSceneIds: ['MD STORY TWO'],
            outputDirectory: 'exports',
        })).toEqual([
            {
                sceneId: 'MD STORY TWO',
                sceneTitle: 'Story Two',
                outputPath: 'exports/story-two.mp4',
                status: 'pending',
            },
        ]);
    });
    test('uses deterministic output naming for selected scenes', () => {
        expect(buildExportJobs(createProject(), {
            selectedSceneIds: ['MD STORY ONE', 'MD STORY TWO'],
            outputDirectory: 'exports',
        }).map((job) => job.outputPath)).toEqual([
            'exports/story-one.mp4',
            'exports/story-two.mp4',
        ]);
    });
    test('returns an empty job list when nothing is selected', () => {
        expect(buildExportJobs(createProject(), {
            selectedSceneIds: [],
            outputDirectory: 'exports',
        })).toEqual([]);
    });
});
