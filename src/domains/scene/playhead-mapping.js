export function timeToFrame(timeSeconds, fps) {
    return Math.round(timeSeconds * fps);
}
export function frameToTime(frame, fps) {
    return frame / fps;
}
export function clampPlayheadFrame(frame, durationFrames) {
    if (durationFrames <= 0) {
        return 0;
    }
    return Math.min(Math.max(frame, 0), durationFrames - 1);
}
