import type { ParallaxLayerName, ParallaxScene } from './model';
export type ParallaxScenePatch = {
    title?: string;
    layers?: Array<{
        name: ParallaxLayerName;
        prompt?: string;
        assetPath?: string;
    }>;
};
export declare function patchParallaxScene(scene: ParallaxScene, patch: ParallaxScenePatch): ParallaxScene;
