import type { ParallaxScene } from './model';
export declare function updateLayerPosition(scene: ParallaxScene, input: {
    layerName: 'background' | 'main' | 'details';
    x: number;
    y: number;
}): ParallaxScene;
export declare function updateLayerOpacity(scene: ParallaxScene, input: {
    layerName: 'background' | 'main' | 'details';
    opacity: number;
}): ParallaxScene;
