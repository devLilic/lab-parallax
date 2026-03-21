import { clampPlayheadFrame } from './playhead-mapping'

export type TimelineState = {
  fps: number
  durationFrames: number
  currentFrame: number
  isPlaying: boolean
}

export function createTimelineState(input: {
  durationFrames: number
  fps: number
}): TimelineState {
  return {
    fps: input.fps,
    durationFrames: input.durationFrames,
    currentFrame: 0,
    isPlaying: false,
  }
}

export function setTimelinePlaying(
  state: TimelineState,
  isPlaying: boolean,
): TimelineState {
  return {
    ...state,
    isPlaying,
  }
}

export function advanceTimeline(
  state: TimelineState,
  frameDelta: number,
): TimelineState {
  if (!state.isPlaying) {
    return state
  }

  const nextFrame = clampPlayheadFrame(
    state.currentFrame + frameDelta,
    state.durationFrames,
  )
  const reachedTimelineEnd = nextFrame >= Math.max(state.durationFrames - 1, 0)

  return {
    ...state,
    currentFrame: nextFrame,
    isPlaying: reachedTimelineEnd ? false : state.isPlaying,
  }
}

export function seekTimeline(
  state: TimelineState,
  frame: number,
): TimelineState {
  return {
    ...state,
    currentFrame: clampPlayheadFrame(frame, state.durationFrames),
  }
}
