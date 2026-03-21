export function timeToFrame(
  timeSeconds: number,
  fps: number,
): number {
  return Math.round(timeSeconds * fps)
}

export function frameToTime(
  frame: number,
  fps: number,
): number {
  return frame / fps
}

export function clampPlayheadFrame(
  frame: number,
  durationFrames: number,
): number {
  if (durationFrames <= 0) {
    return 0
  }

  return Math.min(Math.max(frame, 0), durationFrames - 1)
}
