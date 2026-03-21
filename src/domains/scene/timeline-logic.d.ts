export type TimelineState = {
    fps: number;
    durationFrames: number;
    currentFrame: number;
    isPlaying: boolean;
};
export declare function createTimelineState(input: {
    durationFrames: number;
    fps: number;
}): TimelineState;
export declare function setTimelinePlaying(state: TimelineState, isPlaying: boolean): TimelineState;
export declare function advanceTimeline(state: TimelineState, frameDelta: number): TimelineState;
export declare function seekTimeline(state: TimelineState, frame: number): TimelineState;
