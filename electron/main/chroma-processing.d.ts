import type { ChromaKeySettings } from '../../src/domains/chroma';
export declare function processChromaPreview(input: {
    sourcePath: string;
    settings: ChromaKeySettings;
}): Promise<import("../../src/domains/chroma").ChromaPreviewResult>;
export declare function processChromaFinal(input: {
    sourcePath: string;
    settings: ChromaKeySettings;
}): Promise<import("../../src/domains/chroma").ChromaFinalResult>;
