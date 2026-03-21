import { describe, expect, test } from 'vitest';
import { mapChromaSettingsToPreviewParams, } from '../chroma-preview-contract';
import { createDefaultChromaKeySettings } from '../chroma-settings';
describe('chroma preview contract', () => {
    test('maps validated chroma settings into preview processor params', () => {
        expect(mapChromaSettingsToPreviewParams({
            enabled: true,
            keyColor: '#11aa33',
            similarity: 0.45,
            smoothness: 0.16,
            spill: 0.22,
        })).toEqual({
            enabled: true,
            keyColor: { r: 17, g: 170, b: 51 },
            threshold: 0.45,
            feather: 0.16,
            spillSuppression: 0.22,
        });
    });
    test('keeps preview mapping deterministic for repeated calls', () => {
        const settings = createDefaultChromaKeySettings();
        expect(mapChromaSettingsToPreviewParams(settings)).toEqual(mapChromaSettingsToPreviewParams(settings));
    });
    test('defines a pure processing service contract shape without invoking sharp', async () => {
        const processor = {
            async generatePreview(input) {
                return {
                    outputPath: `${input.outputDirectory}/preview.png`,
                    kind: 'preview',
                    appliedSettings: input.settings,
                };
            },
        };
        await expect(processor.generatePreview({
            sourcePath: 'renders/source.png',
            outputDirectory: 'renders',
            settings: createDefaultChromaKeySettings(),
        })).resolves.toEqual({
            outputPath: 'renders/preview.png',
            kind: 'preview',
            appliedSettings: createDefaultChromaKeySettings(),
        });
    });
});
