import { clampPlayheadFrame } from './playhead-mapping';
export function createTimelineState(input) {
    return {
        fps: input.fps,
        durationFrames: input.durationFrames,
        currentFrame: 0,
        isPlaying: false,
    };
}
export function setTimelinePlaying(state, isPlaying) {
    return {
        ...state,
        isPlaying,
    };
}
export function advanceTimeline(state, frameDelta) {
    if (!state.isPlaying) {
        return state;
    }
    const nextFrame = clampPlayheadFrame(state.currentFrame + frameDelta, state.durationFrames);
    const reachedTimelineEnd = nextFrame >= Math.max(state.durationFrames - 1, 0);
    return {
        ...state,
        currentFrame: nextFrame,
        isPlaying: reachedTimelineEnd ? false : state.isPlaying,
    };
}
export function seekTimeline(state, frame) {
    return {
        ...state,
        currentFrame: clampPlayheadFrame(frame, state.durationFrames),
    };
}
