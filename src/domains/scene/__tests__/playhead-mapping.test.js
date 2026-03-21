import { describe, expect, test } from 'vitest';
import { clampPlayheadFrame, frameToTime, timeToFrame, } from '../playhead-mapping';
describe('playhead mapping', () => {
    test('maps time to frame using fps deterministically', () => {
        expect(timeToFrame(0, 30)).toBe(0);
        expect(timeToFrame(1.5, 30)).toBe(45);
        expect(timeToFrame(2.016, 25)).toBe(50);
    });
    test('maps frame back to time using fps', () => {
        expect(frameToTime(0, 30)).toBe(0);
        expect(frameToTime(45, 30)).toBe(1.5);
        expect(frameToTime(50, 25)).toBe(2);
    });
    test('clamps playhead frames to the valid timeline range', () => {
        expect(clampPlayheadFrame(-1, 150)).toBe(0);
        expect(clampPlayheadFrame(42, 150)).toBe(42);
        expect(clampPlayheadFrame(999, 150)).toBe(149);
    });
});
