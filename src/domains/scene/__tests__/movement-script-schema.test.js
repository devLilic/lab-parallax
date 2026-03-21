import { describe, expect, test } from 'vitest';
import { validateParallaxMotionV1Script } from '../movement-script-schema';
describe('validateParallaxMotionV1Script', () => {
    test('accepts a declarative parallax-motion-v1 script with timeline steps', () => {
        expect(validateParallaxMotionV1Script({
            format: 'parallax-motion-v1',
            version: 1,
            timeline: [
                { at: 0, target: 'background', action: 'pan-x', value: '12' },
                { at: 0.8, target: 'main', action: 'scale', value: '1.05' },
                { at: 1.4, target: 'details', action: 'drift-y', value: '8' },
            ],
        })).toEqual({
            format: 'parallax-motion-v1',
            version: 1,
            timeline: [
                { at: 0, target: 'background', action: 'pan-x', value: '12' },
                { at: 0.8, target: 'main', action: 'scale', value: '1.05' },
                { at: 1.4, target: 'details', action: 'drift-y', value: '8' },
            ],
        });
    });
    test('rejects scripts with the wrong format marker', () => {
        expect(() => validateParallaxMotionV1Script({
            format: 'motion-v2',
            version: 1,
            timeline: [],
        })).toThrow(/format/i);
    });
    test('rejects scripts that target unsupported layers', () => {
        expect(() => validateParallaxMotionV1Script({
            format: 'parallax-motion-v1',
            version: 1,
            timeline: [
                { at: 0, target: 'foreground', action: 'pan-x', value: '12' },
            ],
        })).toThrow(/target/i);
    });
    test('is deterministic for repeated validation of the same script', () => {
        const script = {
            format: 'parallax-motion-v1',
            version: 1,
            timeline: [
                { at: 0, target: 'background', action: 'pan-x', value: '12' },
            ],
        };
        expect(validateParallaxMotionV1Script(script)).toEqual(validateParallaxMotionV1Script(script));
    });
});
