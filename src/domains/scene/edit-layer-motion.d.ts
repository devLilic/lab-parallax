import type { ParallaxScene } from './model';
export type LayerMotionDirection = 'left' | 'right' | 'up' | 'down';
export declare function updateLayerMotion(scene: ParallaxScene, input: {
    layerName: 'background' | 'main' | 'details';
    direction: LayerMotionDirection;
    amplitude: number;
}): ParallaxScene;
