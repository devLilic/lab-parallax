import { useEffect, useMemo, useState } from 'react'
import {
  createExportState,
  failExportRun,
  finishExportRun,
  setExportSelection,
  startExportRun,
} from '@domains/export/export-selection'
import type { ExportJob, ExportState } from '@domains/export/model'
import type { EditableProject } from '@domains/scene/model'

type ExportBatchPanelProps = {
  project: EditableProject | null
}

type ExportStatusTone = 'idle' | 'success' | 'error'

type ExportStatusMessage = {
  tone: ExportStatusTone
  text: string
}

const INITIAL_EXPORT_STATUS: ExportStatusMessage = {
  tone: 'idle',
  text: 'Select the scenes you want to export, then run a focused MP4 batch.',
}

function upsertJob(currentJobs: ExportJob[], nextJob: ExportJob): ExportJob[] {
  const existingIndex = currentJobs.findIndex((job) => job.sceneId === nextJob.sceneId)

  if (existingIndex === -1) {
    return [...currentJobs, nextJob]
  }

  const nextJobs = [...currentJobs]
  nextJobs[existingIndex] = nextJob
  return nextJobs
}

function countJobsByStatus(jobs: ExportJob[], status: ExportJob['status']): number {
  return jobs.filter((job) => job.status === status).length
}

export function ExportBatchPanel({ project }: ExportBatchPanelProps) {
  const [exportState, setExportState] = useState<ExportState>(() => createExportState())
  const [jobs, setJobs] = useState<ExportJob[]>([])
  const [status, setStatus] = useState<ExportStatusMessage>(INITIAL_EXPORT_STATUS)
  const sceneIdsSignature = useMemo(
    () => project?.scenes.map((scene) => scene.id).join('|') ?? '',
    [project],
  )

  useEffect(() => {
    setExportState(createExportState())
    setJobs([])
    setStatus(INITIAL_EXPORT_STATUS)
  }, [project?.sourceFilePath, sceneIdsSignature])

  useEffect(() => {
    const api = window.labParallax

    if (!api) {
      return undefined
    }

    return api.onExportJobStatus((job) => {
      setJobs((currentJobs) => upsertJob(currentJobs, job))
    })
  }, [])

  const selectedCount = exportState.selectedSceneIds.length
  const completedCount = useMemo(() => countJobsByStatus(jobs, 'completed'), [jobs])
  const failedCount = useMemo(() => countJobsByStatus(jobs, 'failed'), [jobs])
  const runningCount = useMemo(() => countJobsByStatus(jobs, 'running'), [jobs])

  async function handleExport() {
    const api = window.labParallax

    if (!project || !selectedCount) {
      return
    }

    if (!api) {
      setExportState((current) => failExportRun(current, 'Desktop export bridge is unavailable.'))
      setStatus({
        tone: 'error',
        text: 'Desktop export bridge is unavailable in this renderer context.',
      })
      return
    }

    setJobs([])
    setExportState((current) => startExportRun(current))
    setStatus({
      tone: 'idle',
      text: `Exporting ${selectedCount} selected scene${selectedCount === 1 ? '' : 's'} to MP4...`,
    })

    try {
      const completedJobs = await api.exportSelectedScenes({
        project,
        selectedSceneIds: exportState.selectedSceneIds,
      })

      setJobs(completedJobs)

      const failedJobsCount = completedJobs.filter((job) => job.status === 'failed').length

      if (failedJobsCount) {
        setExportState((current) => failExportRun(current, 'One or more export jobs failed.'))
        setStatus({
          tone: 'error',
          text: `Finished with ${failedJobsCount} failed job${failedJobsCount === 1 ? '' : 's'}.`,
        })
        return
      }

      setExportState((current) => finishExportRun(current))
      setStatus({
        tone: 'success',
        text: `Exported ${completedJobs.length} scene${completedJobs.length === 1 ? '' : 's'} successfully.`,
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown export error'

      setExportState((current) => failExportRun(current, message))
      setStatus({
        tone: 'error',
        text: `Export failed: ${message}`,
      })
    }
  }

  return (
    <section className="workspace-card workspace-card--export">
      <div className="workspace-card__header">
        <p className="workspace-card__eyebrow">Export</p>
        <h2>Batch MP4 Export</h2>
        <p className="workspace-card__body">
          Choose the scenes you want to send to Remotion. Only the selected rows
          are included in the batch.
        </p>
      </div>

      {!project?.scenes.length ? (
        <p className="workspace-card__empty">
          Import a rundown and build at least one scene before exporting.
        </p>
      ) : (
        <>
          <div className="export-scene-list" role="group" aria-label="Export scenes">
            {project.scenes.map((scene) => {
              const checked = exportState.selectedSceneIds.includes(scene.id)

              return (
                <label key={scene.id} className="export-scene-item checkbox-control checkbox-control--block">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(event) => {
                      const nextSelection = event.currentTarget.checked
                        ? [...exportState.selectedSceneIds, scene.id]
                        : exportState.selectedSceneIds.filter((sceneId) => sceneId !== scene.id)

                      setExportState((current) => setExportSelection(current, nextSelection))
                    }}
                  />

                  <span className="export-scene-item__content">
                    <strong>{scene.title || scene.id}</strong>
                    <small>{scene.id}</small>
                  </span>
                </label>
              )
            })}
          </div>

          <div className={`status-badge status-badge--${status.tone}`}>
            <span className="status-badge__label">Export</span>
            <span className="status-badge__value">{status.text}</span>
          </div>

          <div className="export-summary">
            <span>{selectedCount} selected</span>
            <span>{runningCount} running</span>
            <span>{completedCount} completed</span>
            <span>{failedCount} failed</span>
          </div>

          <div className="preview-toolbar">
            <button
              className="button button--primary"
              type="button"
              disabled={!selectedCount || exportState.status === 'running'}
              onClick={() => {
                void handleExport()
              }}
            >
              {exportState.status === 'running' ? 'Exporting...' : 'Export Selected Scenes'}
            </button>
          </div>

          <div className="export-job-list">
            {jobs.length ? (
              jobs.map((job) => (
                <article key={job.sceneId} className="source-card export-job-item">
                  <div className="export-job-item__header">
                    <h3>{job.sceneTitle}</h3>
                    <span className={`export-job-pill export-job-pill--${job.status}`}>
                      {job.status}
                    </span>
                  </div>

                  <p>{job.outputPath}</p>
                  {job.errorMessage ? <p>{job.errorMessage}</p> : null}
                </article>
              ))
            ) : (
              <p className="workspace-card__empty">
                No export jobs yet. Select one or more scenes to start a batch.
              </p>
            )}
          </div>
        </>
      )}
    </section>
  )
}
