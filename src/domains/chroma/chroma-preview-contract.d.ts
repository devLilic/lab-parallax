import type { ChromaFinalResult, ChromaKeySettings, ChromaPreviewParams, ChromaPreviewResult } from './model';
export type ChromaPreviewProcessor = {
    generatePreview: (input: {
        sourcePath: string;
        outputDirectory: string;
        settings: ChromaKeySettings;
    }) => Promise<ChromaPreviewResult>;
};
export type ChromaFinalProcessor = {
    generateFinal: (input: {
        sourcePath: string;
        outputDirectory: string;
        settings: ChromaKeySettings;
    }) => Promise<ChromaFinalResult>;
};
export declare function mapChromaSettingsToPreviewParams(settings: ChromaKeySettings): ChromaPreviewParams;
