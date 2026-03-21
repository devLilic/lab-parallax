import { useEffect, useMemo, useState } from 'react'
import { updateLayerMotion, type LayerMotionDirection } from '@domains/scene/edit-layer-motion'
import { updateLayerOpacity, updateLayerPosition } from '@domains/scene/edit-layer-transform'
import { resolveLayerFrameState } from '@domains/scene/resolve-layer-frame-state'
import {
  type ParallaxLayer,
  type ParallaxLayerName,
  type ParallaxScene,
} from '@domains/scene/model'

type SceneLayerEditorPanelProps = {
  scene: ParallaxScene | null
  onSceneChange: (scene: ParallaxScene) => void
}

function getLayerMotionState(layer: ParallaxLayer): {
  direction: LayerMotionDirection
  amplitude: number
} {
  const motionEntry = layer.movement.timeline.find(
    (entry) =>
      entry.target === layer.name
      && entry.at === 1
      && (entry.action === 'pan-x' || entry.action === 'drift-y'),
  )

  if (!motionEntry) {
    return {
      direction: 'right',
      amplitude: 0,
    }
  }

  const value = Number(motionEntry.value)
  const amplitude = Number.isNaN(value) ? 0 : Math.abs(value)

  if (motionEntry.action === 'pan-x') {
    return {
      direction: value < 0 ? 'left' : 'right',
      amplitude,
    }
  }

  return {
    direction: value < 0 ? 'up' : 'down',
    amplitude,
  }
}

function toLayerLabel(name: ParallaxLayerName): string {
  if (name === 'background') {
    return 'Background'
  }

  if (name === 'main') {
    return 'Main'
  }

  return 'Details'
}

export function SceneLayerEditorPanel({
  scene,
  onSceneChange,
}: SceneLayerEditorPanelProps) {
  const [activeLayerName, setActiveLayerName] = useState<ParallaxLayerName>('background')

  useEffect(() => {
    setActiveLayerName('background')
  }, [scene?.id])

  const activeLayer = useMemo(
    () => scene?.layers.find((layer) => layer.name === activeLayerName) ?? null,
    [activeLayerName, scene],
  )

  if (!scene || !activeLayer) {
    return (
      <section className="workspace-card workspace-card--inspector">
        <div className="workspace-card__header">
          <p className="workspace-card__eyebrow">Inspector</p>
          <h2>Layer Editor</h2>
        </div>

        <p className="workspace-card__empty">
          Select a playlist item to inspect and tune its scene layers.
        </p>
      </section>
    )
  }

  const baseState = resolveLayerFrameState(activeLayer, 0)
  const motionState = getLayerMotionState(activeLayer)

  return (
    <section className="workspace-card workspace-card--inspector">
      <div className="workspace-card__header">
        <p className="workspace-card__eyebrow">Inspector</p>
        <h2>Layer Editor</h2>
        <p className="workspace-card__body">
          Tune the selected layer with simple numeric controls. Changes update the
          live preview immediately.
        </p>
      </div>

      <div className="layer-list" role="tablist" aria-label="Scene layers">
        {scene.layers.map((layer) => {
          const isActive = layer.name === activeLayerName

          return (
            <button
              key={layer.name}
              className={`layer-list__item${isActive ? ' layer-list__item--active' : ''}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveLayerName(layer.name)}
            >
              <strong>{toLayerLabel(layer.name)}</strong>
              <small>{layer.prompt || 'No prompt yet'}</small>
            </button>
          )
        })}
      </div>

      <div className="inspector-grid">
        <div className="field-group">
          <label className="field-group__label" htmlFor="layer-position-x">
            X Position
          </label>
          <input
            id="layer-position-x"
            className="field-control"
            type="number"
            value={baseState.x}
            onChange={(event) => {
              onSceneChange(updateLayerPosition(scene, {
                layerName: activeLayer.name,
                x: Number(event.currentTarget.value),
                y: baseState.y,
              }))
            }}
          />
        </div>

        <div className="field-group">
          <label className="field-group__label" htmlFor="layer-position-y">
            Y Position
          </label>
          <input
            id="layer-position-y"
            className="field-control"
            type="number"
            value={baseState.y}
            onChange={(event) => {
              onSceneChange(updateLayerPosition(scene, {
                layerName: activeLayer.name,
                x: baseState.x,
                y: Number(event.currentTarget.value),
              }))
            }}
          />
        </div>
      </div>

      <div className="field-group">
        <label className="field-group__label" htmlFor="layer-opacity">
          Opacity
        </label>
        <input
          id="layer-opacity"
          className="range-control"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={baseState.opacity}
          onChange={(event) => {
            onSceneChange(updateLayerOpacity(scene, {
              layerName: activeLayer.name,
              opacity: Number(event.currentTarget.value),
            }))
          }}
        />
        <p className="field-group__hint">{baseState.opacity.toFixed(2)}</p>
      </div>

      <div className="field-group">
        <span className="field-group__label">Motion Direction</span>
        <div className="segmented-control" role="group" aria-label="Motion direction">
          {(['left', 'right', 'up', 'down'] as const).map((direction) => {
            const isActive = motionState.direction === direction

            return (
              <button
                key={direction}
                className={`segmented-control__item${isActive ? ' segmented-control__item--active' : ''}`}
                type="button"
                onClick={() => {
                  onSceneChange(updateLayerMotion(scene, {
                    layerName: activeLayer.name,
                    direction,
                    amplitude: motionState.amplitude,
                  }))
                }}
              >
                {direction}
              </button>
            )
          })}
        </div>
      </div>

      <div className="field-group">
        <label className="field-group__label" htmlFor="layer-amplitude">
          Motion Amplitude
        </label>
        <input
          id="layer-amplitude"
          className="range-control"
          type="range"
          min="0"
          max="100"
          step="1"
          value={motionState.amplitude}
          onChange={(event) => {
            onSceneChange(updateLayerMotion(scene, {
              layerName: activeLayer.name,
              direction: motionState.direction,
              amplitude: Number(event.currentTarget.value),
            }))
          }}
        />
        <input
          className="field-control"
          type="number"
          min="0"
          max="100"
          value={motionState.amplitude}
          onChange={(event) => {
            onSceneChange(updateLayerMotion(scene, {
              layerName: activeLayer.name,
              direction: motionState.direction,
              amplitude: Number(event.currentTarget.value),
            }))
          }}
        />
      </div>
    </section>
  )
}
