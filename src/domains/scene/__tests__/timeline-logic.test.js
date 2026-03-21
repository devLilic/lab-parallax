import { describe, expect, test } from 'vitest';
import { advanceTimeline, createTimelineState, seekTimeline, setTimelinePlaying, } from '../timeline-logic';
describe('timeline logic', () => {
    test('creates a paused timeline state at frame zero', () => {
        expect(createTimelineState({ durationFrames: 150, fps: 30 })).toEqual({
            fps: 30,
            durationFrames: 150,
            currentFrame: 0,
            isPlaying: false,
        });
    });
    test('does not advance frames while paused', () => {
        const state = createTimelineState({ durationFrames: 150, fps: 30 });
        expect(advanceTimeline(state, 12)).toEqual(state);
    });
    test('advances frames while playing and preserves playback state before the end', () => {
        const state = setTimelinePlaying(createTimelineState({ durationFrames: 150, fps: 30 }), true);
        expect(advanceTimeline(state, 12)).toEqual({
            fps: 30,
            durationFrames: 150,
            currentFrame: 12,
            isPlaying: true,
        });
    });
    test('clamps at the end of the timeline and stops playback', () => {
        const state = setTimelinePlaying(seekTimeline(createTimelineState({ durationFrames: 150, fps: 30 }), 145), true);
        expect(advanceTimeline(state, 12)).toEqual({
            fps: 30,
            durationFrames: 150,
            currentFrame: 149,
            isPlaying: false,
        });
    });
    test('seeks to a clamped frame deterministically', () => {
        const state = createTimelineState({ durationFrames: 150, fps: 30 });
        expect(seekTimeline(state, -4)).toEqual({
            fps: 30,
            durationFrames: 150,
            currentFrame: 0,
            isPlaying: false,
        });
        expect(seekTimeline(state, 999)).toEqual({
            fps: 30,
            durationFrames: 150,
            currentFrame: 149,
            isPlaying: false,
        });
    });
});
