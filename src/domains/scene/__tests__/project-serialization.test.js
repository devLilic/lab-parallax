import { describe, expect, test } from 'vitest';
import { deserializeEditableProject, serializeEditableProject, } from '../project-serialization';
function createProject() {
    return {
        schemaVersion: 1,
        sourceFilePath: 'projects/demo/project.lab.json',
        playlist: [],
        scenes: [
            {
                id: 'MD STORY ONE',
                title: 'Edited title',
                sourceItemId: 'MD STORY ONE',
                layers: [
                    {
                        name: 'background',
                        prompt: 'soft skyline',
                        assetPath: 'assets/backgrounds/skyline.png',
                        movement: { format: 'parallax-motion-v1', version: 1, timeline: [] },
                    },
                    {
                        name: 'main',
                        prompt: 'anchor portrait',
                        assetPath: 'assets/main/anchor.png',
                        movement: { format: 'parallax-motion-v1', version: 1, timeline: [] },
                    },
                    {
                        name: 'details',
                        prompt: 'accent particles',
                        assetPath: 'assets/details/particles.png',
                        movement: { format: 'parallax-motion-v1', version: 1, timeline: [] },
                    },
                ],
            },
        ],
    };
}
describe('editable project serialization', () => {
    test('serializes a project with schemaVersion and relative asset references intact', () => {
        expect(serializeEditableProject(createProject())).toEqual({
            schemaVersion: 1,
            sourceFilePath: 'projects/demo/project.lab.json',
            playlist: [],
            scenes: [
                {
                    id: 'MD STORY ONE',
                    title: 'Edited title',
                    sourceItemId: 'MD STORY ONE',
                    layers: [
                        {
                            name: 'background',
                            prompt: 'soft skyline',
                            assetPath: 'assets/backgrounds/skyline.png',
                            movement: { format: 'parallax-motion-v1', version: 1, timeline: [] },
                        },
                        {
                            name: 'main',
                            prompt: 'anchor portrait',
                            assetPath: 'assets/main/anchor.png',
                            movement: { format: 'parallax-motion-v1', version: 1, timeline: [] },
                        },
                        {
                            name: 'details',
                            prompt: 'accent particles',
                            assetPath: 'assets/details/particles.png',
                            movement: { format: 'parallax-motion-v1', version: 1, timeline: [] },
                        },
                    ],
                },
            ],
        });
    });
    test('deserializes valid project payloads and restores safe defaults for missing collections', () => {
        expect(deserializeEditableProject({
            schemaVersion: 1,
            sourceFilePath: 'projects/demo/project.lab.json',
        })).toEqual({
            schemaVersion: 1,
            sourceFilePath: 'projects/demo/project.lab.json',
            playlist: [],
            scenes: [],
        });
    });
    test('round-trips a serialized project deterministically', () => {
        const serialized = serializeEditableProject(createProject());
        expect(serializeEditableProject(deserializeEditableProject(serialized))).toEqual(serialized);
    });
});
