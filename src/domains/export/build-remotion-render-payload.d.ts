import type { ParallaxScene } from '@domains/scene';
import type { RemotionRenderPayload } from './model';
export declare function buildRemotionRenderPayload(scene: ParallaxScene, options: {
    compositionId: string;
    fps: number;
    durationFrames: number;
    width: number;
    height: number;
}): RemotionRenderPayload;
