export type ChromaKeySettings = {
    enabled: boolean;
    keyColor: string;
    similarity: number;
    smoothness: number;
    spill: number;
};
export type ChromaPreviewParams = {
    enabled: boolean;
    keyColor: {
        r: number;
        g: number;
        b: number;
    };
    threshold: number;
    feather: number;
    spillSuppression: number;
};
export type ChromaPreviewResult = {
    outputPath: string;
    kind: 'preview';
    appliedSettings: ChromaKeySettings;
};
export type ChromaFinalResult = {
    outputPath: string;
    kind: 'final';
    appliedSettings: ChromaKeySettings;
};
