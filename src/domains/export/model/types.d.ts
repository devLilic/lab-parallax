import type { ParallaxScene } from '@domains/scene';
export type ExportStatus = 'idle' | 'running' | 'completed' | 'failed';
export type ExportState = {
    selectedSceneIds: string[];
    status: ExportStatus;
    errorMessage: string | null;
};
export type ExportJob = {
    sceneId: string;
    sceneTitle: string;
    outputPath: string;
    status: 'pending' | 'running' | 'completed' | 'failed';
    errorMessage?: string;
};
export type BuildExportJobsOptions = {
    selectedSceneIds: string[];
    outputDirectory: string;
};
export type RemotionRenderPayload = {
    compositionId: string;
    outputStem: string;
    inputProps: {
        scene: ParallaxScene;
    };
    renderConfig: {
        fps: number;
        durationFrames: number;
        width: number;
        height: number;
    };
};
