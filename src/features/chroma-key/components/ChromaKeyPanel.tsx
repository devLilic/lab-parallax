import { useEffect, useMemo, useState } from 'react'
import { mapChromaSettingsToPreviewParams } from '@domains/chroma/chroma-preview-contract'
import {
  createDefaultChromaKeySettings,
  validateChromaKeySettings,
} from '@domains/chroma/chroma-settings'
import type {
  ChromaFinalResult,
  ChromaKeySettings,
  ChromaPreviewResult,
} from '@domains/chroma/model'

type ChromaKeyPanelProps = {
  sceneId: string | null
}

type ImportableImageFile = File & {
  path?: string
}

type ChromaProcessState = {
  tone: 'idle' | 'success' | 'error'
  text: string
}

const INITIAL_PROCESS_STATE: ChromaProcessState = {
  tone: 'idle',
  text: 'Select an image plate and tune the chroma controls to generate a preview.',
}

function toFileUrl(filePath: string): string {
  return `file:///${filePath.replaceAll('\\', '/')}`
}

export function ChromaKeyPanel({ sceneId }: ChromaKeyPanelProps) {
  const [settings, setSettings] = useState<ChromaKeySettings>(() => createDefaultChromaKeySettings())
  const [selectedFile, setSelectedFile] = useState<ImportableImageFile | null>(null)
  const [previewSource, setPreviewSource] = useState<string | null>(null)
  const [previewResult, setPreviewResult] = useState<ChromaPreviewResult | null>(null)
  const [finalResult, setFinalResult] = useState<ChromaFinalResult | null>(null)
  const [status, setStatus] = useState<ChromaProcessState>(INITIAL_PROCESS_STATE)
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    setSettings(createDefaultChromaKeySettings())
    setPreviewResult(null)
    setFinalResult(null)
    setStatus(INITIAL_PROCESS_STATE)
  }, [sceneId])

  useEffect(() => {
    return () => {
      if (previewSource?.startsWith('blob:')) {
        URL.revokeObjectURL(previewSource)
      }
    }
  }, [previewSource])

  const previewParams = useMemo(() => mapChromaSettingsToPreviewParams(settings), [settings])

  async function runPreview() {
    const sourcePath = selectedFile?.path
    const api = window.labParallax

    if (!sourcePath || !api) {
      setStatus({
        tone: 'error',
        text: 'Preview processing requires the desktop app file bridge and a selected image file.',
      })
      return
    }

    setIsProcessing(true)
    setStatus({
      tone: 'idle',
      text: 'Generating chroma preview...',
    })

    try {
      const result = await api.processChromaPreview({
        sourcePath,
        settings,
      })

      setPreviewResult(result)
      setStatus({
        tone: 'success',
        text: `Preview ready: ${result.outputPath}`,
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown preview error'

      setStatus({
        tone: 'error',
        text: `Preview failed: ${message}`,
      })
    } finally {
      setIsProcessing(false)
    }
  }

  async function runFinal() {
    const sourcePath = selectedFile?.path
    const api = window.labParallax

    if (!sourcePath || !api) {
      setStatus({
        tone: 'error',
        text: 'Final processing requires the desktop app file bridge and a selected image file.',
      })
      return
    }

    setIsProcessing(true)
    setStatus({
      tone: 'idle',
      text: 'Applying final chroma processing...',
    })

    try {
      const result = await api.processChromaFinal({
        sourcePath,
        settings,
      })

      setFinalResult(result)
      setStatus({
        tone: 'success',
        text: `Final output ready: ${result.outputPath}`,
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown final processing error'

      setStatus({
        tone: 'error',
        text: `Final processing failed: ${message}`,
      })
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <section className="workspace-card workspace-card--chroma">
      <div className="workspace-card__header">
        <p className="workspace-card__eyebrow">Chroma</p>
        <h2>Key Panel</h2>
        <p className="workspace-card__body">
          Tune simple key settings, generate a local preview, and run a final pass
          through the desktop chroma service.
        </p>
      </div>

      <div className="field-group">
        <label className="field-group__label" htmlFor="chroma-file-input">
          Source Plate
        </label>
        <input
          id="chroma-file-input"
          className="field-control"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={(event) => {
            const nextFile = event.currentTarget.files?.[0] as ImportableImageFile | undefined
            if (!nextFile) {
              return
            }

            setSelectedFile(nextFile)
            setPreviewResult(null)
            setFinalResult(null)
            setStatus(INITIAL_PROCESS_STATE)

            setPreviewSource((current) => {
              if (current?.startsWith('blob:')) {
                URL.revokeObjectURL(current)
              }

              return URL.createObjectURL(nextFile)
            })
          }}
        />
        <p className="field-group__hint">
          {selectedFile ? `${selectedFile.name}${selectedFile.path ? ` - ${selectedFile.path}` : ''}` : 'No image selected yet.'}
        </p>
      </div>

      <div className="field-group field-group--inline">
        <label className="checkbox-control">
          <input
            type="checkbox"
            checked={settings.enabled}
            onChange={(event) => {
              const enabled = event.currentTarget.checked

              setSettings((current) => validateChromaKeySettings({
                ...current,
                enabled,
              }))
            }}
          />
          <span>Enable chroma key</span>
        </label>

        <label className="field-group__label field-group__label--compact" htmlFor="chroma-key-color">
          Key Color
        </label>
        <input
          id="chroma-key-color"
          className="color-control"
          type="color"
          value={settings.keyColor}
          onChange={(event) => {
            const keyColor = event.currentTarget.value

            setSettings((current) => validateChromaKeySettings({
              ...current,
              keyColor,
            }))
          }}
        />
      </div>

      <div className="field-group">
        <label className="field-group__label" htmlFor="chroma-threshold">
          Threshold
        </label>
        <input
          id="chroma-threshold"
          className="range-control"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={settings.similarity}
          onChange={(event) => {
            const similarity = Number(event.currentTarget.value)

            setSettings((current) => validateChromaKeySettings({
              ...current,
              similarity,
            }))
          }}
        />
        <p className="field-group__hint">{settings.similarity.toFixed(2)}</p>
      </div>

      <div className="inspector-grid">
        <div className="field-group">
          <label className="field-group__label" htmlFor="chroma-smoothness">
            Smoothness
          </label>
          <input
            id="chroma-smoothness"
            className="range-control"
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={settings.smoothness}
            onChange={(event) => {
              const smoothness = Number(event.currentTarget.value)

              setSettings((current) => validateChromaKeySettings({
                ...current,
                smoothness,
              }))
            }}
          />
          <p className="field-group__hint">{settings.smoothness.toFixed(2)}</p>
        </div>

        <div className="field-group">
          <label className="field-group__label" htmlFor="chroma-spill">
            Spill Suppression
          </label>
          <input
            id="chroma-spill"
            className="range-control"
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={settings.spill}
            onChange={(event) => {
              const spill = Number(event.currentTarget.value)

              setSettings((current) => validateChromaKeySettings({
                ...current,
                spill,
              }))
            }}
          />
          <p className="field-group__hint">{settings.spill.toFixed(2)}</p>
        </div>
      </div>

      <div className={`status-badge status-badge--${status.tone}`}>
        <span className="status-badge__label">Processing</span>
        <span className="status-badge__value">{status.text}</span>
      </div>

      <div className="preview-toolbar">
        <button
          className="button button--primary"
          type="button"
          onClick={() => {
            void runPreview()
          }}
          disabled={isProcessing || !selectedFile}
        >
          {isProcessing ? 'Processing...' : 'Generate Preview'}
        </button>

        <button
          className="button button--secondary"
          type="button"
          onClick={() => {
            void runFinal()
          }}
          disabled={isProcessing || !selectedFile}
        >
          Apply Final
        </button>
      </div>

      <div className="chroma-card-grid">
        <article className="source-card">
          <h3>Preview Params</h3>
          <p>Enabled: {previewParams.enabled ? 'Yes' : 'No'}</p>
          <p>
            Key RGB: {previewParams.keyColor.r}, {previewParams.keyColor.g}, {previewParams.keyColor.b}
          </p>
          <p>Threshold: {previewParams.threshold.toFixed(2)}</p>
          <p>Feather: {previewParams.feather.toFixed(2)}</p>
          <p>Spill: {previewParams.spillSuppression.toFixed(2)}</p>
        </article>

        <article className="source-card">
          <h3>Outputs</h3>
          <p>Preview: {previewResult?.outputPath ?? 'Not generated yet'}</p>
          <p>Final: {finalResult?.outputPath ?? 'Not generated yet'}</p>
        </article>
      </div>

      {(previewSource || previewResult?.outputPath) ? (
        <div className="chroma-preview-grid">
          {previewSource ? (
            <figure className="chroma-preview-tile">
              <figcaption>Source</figcaption>
              <img src={previewSource} alt="Selected chroma source" />
            </figure>
          ) : null}

          {previewResult?.outputPath ? (
            <figure className="chroma-preview-tile">
              <figcaption>Processed Preview</figcaption>
              <img src={toFileUrl(previewResult.outputPath)} alt="Processed chroma preview" />
            </figure>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}
