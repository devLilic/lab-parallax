import { useEffect, useState } from 'react'
import { clampPlayheadFrame, frameToTime } from '@domains/scene/playhead-mapping'
import { resolveLayerFrameState } from '@domains/scene/resolve-layer-frame-state'
import {
  advanceTimeline,
  createTimelineState,
  seekTimeline,
  setTimelinePlaying,
} from '@domains/scene/timeline-logic'
import type { ParallaxScene } from '@domains/scene/model'

type ScenePreviewPanelProps = {
  scene: ParallaxScene | null
}

const PREVIEW_FPS = 30
const PREVIEW_DURATION_FRAMES = 150

function formatPreviewTime(timeSeconds: number): string {
  return `${timeSeconds.toFixed(1)}s`
}

export function ScenePreviewPanel({ scene }: ScenePreviewPanelProps) {
  const [timeline, setTimeline] = useState(() =>
    createTimelineState({ durationFrames: PREVIEW_DURATION_FRAMES, fps: PREVIEW_FPS }),
  )

  useEffect(() => {
    setTimeline(createTimelineState({ durationFrames: PREVIEW_DURATION_FRAMES, fps: PREVIEW_FPS }))
  }, [scene?.id, scene?.title])

  useEffect(() => {
    if (!timeline.isPlaying) {
      return
    }

    const timer = window.setInterval(() => {
      setTimeline((current) => advanceTimeline(current, 1))
    }, 1000 / timeline.fps)

    return () => {
      window.clearInterval(timer)
    }
  }, [timeline.fps, timeline.isPlaying])

  if (!scene) {
    return (
      <section className="workspace-card workspace-card--preview">
        <div className="workspace-card__header">
          <p className="workspace-card__eyebrow">Preview</p>
          <h2>Scene Player</h2>
        </div>

        <p className="workspace-card__empty">
          Select a playlist item to preview a simple layered parallax scene.
        </p>
      </section>
    )
  }

  const currentTime = frameToTime(timeline.currentFrame, timeline.fps)
  const currentBackground = resolveLayerFrameState(scene.layers[0], currentTime)
  const currentMain = resolveLayerFrameState(scene.layers[1], currentTime)
  const currentDetails = resolveLayerFrameState(scene.layers[2], currentTime)
  const playheadPercent = (timeline.currentFrame / Math.max(timeline.durationFrames - 1, 1)) * 100

  return (
    <section className="workspace-card workspace-card--preview">
      <div className="workspace-card__header">
        <p className="workspace-card__eyebrow">Preview</p>
        <h2>{scene.title || scene.id}</h2>
        <p className="workspace-card__body">
          Lightweight scene player using the current lab scene model and deterministic
          timeline helpers.
        </p>
      </div>

      <div className="preview-stage">
        <div
          className="preview-stage__layer preview-stage__layer--background"
          style={{
            transform: `translate(${currentBackground.x}px, ${currentBackground.y}px) scale(${currentBackground.scale})`,
            opacity: currentBackground.opacity,
          }}
        >
          <span>Background</span>
          <strong>{scene.layers[0].prompt || 'Scene space'}</strong>
        </div>

        <div
          className="preview-stage__layer preview-stage__layer--main"
          style={{
            transform: `translate(${currentMain.x}px, ${currentMain.y}px) scale(${currentMain.scale})`,
            opacity: currentMain.opacity,
          }}
        >
          <span>Main</span>
          <strong>{scene.layers[1].prompt || scene.title}</strong>
        </div>

        <div
          className="preview-stage__layer preview-stage__layer--details"
          style={{
            transform: `translate(${currentDetails.x}px, ${currentDetails.y}px) scale(${currentDetails.scale})`,
            opacity: currentDetails.opacity,
          }}
        >
          <span>Details</span>
          <p>{scene.layers[2].prompt || 'Intro copy will appear here.'}</p>
        </div>
      </div>

      <div className="preview-toolbar">
        <button
          className="button button--primary"
          type="button"
          onClick={() => {
            setTimeline((current) => {
              if (current.isPlaying) {
                return setTimelinePlaying(current, false)
              }

              const rewound =
                current.currentFrame >= current.durationFrames - 1
                  ? seekTimeline(current, 0)
                  : current

              return setTimelinePlaying(rewound, true)
            })
          }}
        >
          {timeline.isPlaying ? 'Pause' : 'Play'}
        </button>

        <div className="preview-toolbar__status">
          <strong>{formatPreviewTime(currentTime)}</strong>
          <span>{timeline.currentFrame + 1} / {timeline.durationFrames} frames</span>
        </div>
      </div>

      <div
        className="timeline-strip"
        role="slider"
        tabIndex={0}
        aria-label="Scene preview timeline"
        aria-valuemin={0}
        aria-valuemax={timeline.durationFrames - 1}
        aria-valuenow={timeline.currentFrame}
        onClick={(event) => {
          const bounds = event.currentTarget.getBoundingClientRect()
          const ratio = (event.clientX - bounds.left) / bounds.width
          const nextFrame = clampPlayheadFrame(
            Math.round(ratio * (timeline.durationFrames - 1)),
            timeline.durationFrames,
          )

          setTimeline((current) => seekTimeline(current, nextFrame))
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') {
            setTimeline((current) => seekTimeline(current, current.currentFrame - 1))
          }

          if (event.key === 'ArrowRight') {
            setTimeline((current) => seekTimeline(current, current.currentFrame + 1))
          }
        }}
      >
        <div className="timeline-strip__track" />
        <div className="timeline-strip__progress" style={{ width: `${playheadPercent}%` }} />
        <div className="timeline-strip__playhead" style={{ left: `${playheadPercent}%` }} />
      </div>
    </section>
  )
}
