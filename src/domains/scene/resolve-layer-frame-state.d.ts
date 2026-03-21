import type { ParallaxLayer } from './model';
export type ResolvedLayerFrameState = {
    x: number;
    y: number;
    scale: number;
    opacity: number;
};
export declare function resolveLayerFrameState(layer: ParallaxLayer, timeSeconds: number): ResolvedLayerFrameState;
