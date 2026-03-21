import type { PlaylistItem } from '@domains/playlist';
import type { ParallaxMotionV1Script } from '../movement-script-schema';
export type ParallaxLayerName = 'background' | 'main' | 'details';
export type ParallaxLayer = {
    name: ParallaxLayerName;
    prompt: string;
    assetPath: string;
    movement: ParallaxMotionV1Script;
};
export type ParallaxScene = {
    id: string;
    title: string;
    sourceItemId: string;
    layers: [ParallaxLayer, ParallaxLayer, ParallaxLayer];
};
export type EditableProject = {
    schemaVersion: 1;
    sourceFilePath: string;
    playlist: PlaylistItem[];
    scenes: ParallaxScene[];
};
export type SerializedEditableProject = {
    schemaVersion: 1;
    sourceFilePath: string;
    playlist: PlaylistItem[];
    scenes: Array<{
        id: string;
        title: string;
        sourceItemId: string;
        layers: Array<{
            name: ParallaxLayerName;
            prompt: string;
            assetPath: string;
            movement: ParallaxMotionV1Script;
        }>;
    }>;
};
