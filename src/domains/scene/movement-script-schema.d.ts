export type ParallaxMotionV1Script = {
    format: 'parallax-motion-v1';
    version: 1;
    timeline: Array<{
        at: number;
        target: 'background' | 'main' | 'details';
        action: string;
        value: string;
    }>;
};
export declare function validateParallaxMotionV1Script(script: unknown): ParallaxMotionV1Script;
