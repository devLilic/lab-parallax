import React from 'react'
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import type { ParallaxScene } from '../domains/scene'
import { frameToTime, resolveLayerFrameState } from '../domains/scene'

type ParallaxSceneCompositionProps = {
  scene: ParallaxScene
}

export function ParallaxSceneComposition({
  scene,
}: ParallaxSceneCompositionProps) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const time = frameToTime(frame, fps)

  const background = resolveLayerFrameState(scene.layers[0], time)
  const main = resolveLayerFrameState(scene.layers[1], time)
  const details = resolveLayerFrameState(scene.layers[2], time)

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #09111f 0%, #14181d 100%)',
        color: '#f4f1ea',
        fontFamily: 'Georgia, "Times New Roman", serif',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: '6% 4% 26%',
          borderRadius: 48,
          padding: 48,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          background: 'linear-gradient(135deg, rgba(87,129,178,0.36), rgba(37,65,102,0.24))',
          border: '1px solid rgba(167,196,226,0.24)',
          transform: `translate(${background.x}px, ${background.y}px) scale(${background.scale})`,
          opacity: background.opacity,
        }}
      >
        <div style={{ fontSize: 24, letterSpacing: 4, textTransform: 'uppercase', opacity: 0.7 }}>
          Background
        </div>
        <div style={{ fontSize: 92, lineHeight: 0.95, maxWidth: '80%' }}>
          {scene.layers[0].prompt || scene.title || scene.id}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '12%',
          width: '38%',
          minHeight: '34%',
          padding: 40,
          borderRadius: 56,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          color: '#1c1510',
          background: 'linear-gradient(160deg, rgba(213,175,125,0.98), rgba(177,117,68,0.92))',
          boxShadow: '0 40px 80px rgba(0,0,0,0.32)',
          transform: `translate(${main.x}px, ${main.y}px) scale(${main.scale})`,
          opacity: main.opacity,
        }}
      >
        <div style={{ fontSize: 24, letterSpacing: 4, textTransform: 'uppercase', opacity: 0.65 }}>
          Main
        </div>
        <div style={{ fontSize: 84, lineHeight: 0.95 }}>
          {scene.layers[1].prompt || scene.title || 'Parallax Scene'}
        </div>
        <div style={{ fontSize: 24, opacity: 0.7 }}>
          {scene.layers[1].assetPath || scene.sourceItemId}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          right: '4%',
          bottom: '4%',
          width: '32%',
          padding: 28,
          borderRadius: 28,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          background: 'rgba(14,14,16,0.82)',
          border: '1px solid rgba(244,241,234,0.12)',
          transform: `translate(${details.x}px, ${details.y}px) scale(${details.scale})`,
          opacity: details.opacity,
        }}
      >
        <div style={{ fontSize: 20, letterSpacing: 4, textTransform: 'uppercase', opacity: 0.7 }}>
          Details
        </div>
        <div style={{ fontSize: 42, lineHeight: 1.1 }}>
          {scene.layers[2].prompt || 'Additional story detail'}
        </div>
        <div style={{ fontSize: 22, opacity: 0.72 }}>
          {scene.layers[2].assetPath || scene.id}
        </div>
      </div>
    </AbsoluteFill>
  )
}
