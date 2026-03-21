import { startTransition, useMemo, useState } from 'react'
import {
  createPlaylistStoreState,
  importRundownIntoPlaylistStore,
  selectActivePlaylistItem,
  type PlaylistStoreState,
  updateEditablePlaylistIntro,
  updateEditablePlaylistTitle,
} from '@app/store/playlist-store'
import { buildPlaylistFromSections, selectActivePlaylistItemDetail } from '@domains/playlist'
import { parseEnpsHtml } from '@domains/rundown'
import type { EditableProject, ParallaxScene } from '@domains/scene/model'
import { ChromaKeyPanel } from '@features/chroma-key'
import { ExportBatchPanel } from '@features/export-batch'
import { ImportRundownPanel } from '@features/import-rundown'
import { ItemDetailsPanel } from '@features/item-details'
import { PlaylistBrowserPanel } from '@features/playlist-browser'
import { SceneLayerEditorPanel } from '@features/scene-editor'
import { createLabPreviewScene, ScenePreviewPanel } from '@features/scene-preview'
import { labMetadata } from '@shared/config/lab-metadata'
import { StatusBadge } from '@ui/components/StatusBadge'
import { AppShell } from '@ui/layouts/AppShell'

type LabWorkspaceRouteProps = {
  mainMessage: string | null
  runtimeStatus: string
}

type ImportStatus = {
  tone: 'idle' | 'success' | 'error'
  text: string
}

const INITIAL_IMPORT_STATUS: ImportStatus = {
  tone: 'idle',
  text: 'Import one ENPS HTM file to generate a working playlist.',
}

export function LabWorkspaceRoute({
  mainMessage,
  runtimeStatus,
}: LabWorkspaceRouteProps) {
  const [store, setStore] = useState<PlaylistStoreState>(() => createPlaylistStoreState())
  const [sceneDrafts, setSceneDrafts] = useState<Record<string, ParallaxScene>>({})
  const [importStatus, setImportStatus] = useState<ImportStatus>(INITIAL_IMPORT_STATUS)
  const [importedFileName, setImportedFileName] = useState<string | null>(null)

  const activeItemDetail = useMemo(() => selectActivePlaylistItemDetail(store), [store])
  const project = useMemo<EditableProject | null>(() => {
    if (!store.playlist.length) {
      return null
    }

    return {
      schemaVersion: 1,
      sourceFilePath: importedFileName ?? 'lab-parallax-session',
      playlist: store.playlist,
      scenes: store.playlist.map((item) => sceneDrafts[item.baseSlug] ?? createLabPreviewScene(item)),
    }
  }, [importedFileName, sceneDrafts, store.playlist])

  const activeScene = useMemo(() => {
    if (!activeItemDetail.item) {
      return null
    }

    return sceneDrafts[activeItemDetail.item.baseSlug]
      ?? createLabPreviewScene(activeItemDetail.item)
  }, [activeItemDetail.item, sceneDrafts])

  async function handleFileImport(file: File) {
    try {
      const html = await file.text()
      const rundown = parseEnpsHtml(html)
      const playlist = buildPlaylistFromSections(rundown.sections)

      startTransition(() => {
        setStore((current) =>
          importRundownIntoPlaylistStore(current, { rundown, playlist }),
        )
        setSceneDrafts({})
        setImportedFileName(file.name)
        setImportStatus({
          tone: 'success',
          text: playlist.length
            ? `Imported ${playlist.length} playlist item${playlist.length === 1 ? '' : 's'} from ${file.name}.`
            : `Imported ${file.name}, but no supported playlist items were found.`,
        })
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown import error'

      setImportStatus({
        tone: 'error',
        text: `Import failed: ${message}`,
      })
    }
  }

  return (
    <AppShell panelClassName="app-shell__panel app-shell__panel--workspace">
      <div className="lab-workspace">
        <header className="workspace-header">
          <div className="workspace-header__copy">
            <p className="workspace-header__eyebrow">{labMetadata.phaseLabel}</p>
            <h1>{labMetadata.name}</h1>
            <p className="workspace-header__lead">
              Import one ENPS HTM rundown, inspect the derived playlist, and edit
              the first usable title and intro fields directly in the renderer.
            </p>
          </div>

          <div className="workspace-header__status">
            <StatusBadge label="Renderer" tone="neutral" value={runtimeStatus} />
            <StatusBadge
              label="Main"
              tone={mainMessage ? 'neutral' : 'muted'}
              value={mainMessage ?? 'Waiting for Electron main status'}
            />
            <StatusBadge
              label="Import"
              tone={importStatus.tone}
              value={importStatus.text}
            />
          </div>
        </header>

        <div className="workspace-grid">
          <aside className="workspace-sidebar">
            <ImportRundownPanel
              importedFileName={importedFileName}
              onImportFile={handleFileImport}
            />

            <PlaylistBrowserPanel
              activeItemId={store.activeItemId}
              items={store.playlist}
              onSelectItem={(baseSlug) => {
                setStore((current) => selectActivePlaylistItem(current, baseSlug))
              }}
            />
          </aside>

          <div className="workspace-main">
            <ItemDetailsPanel
              detail={activeItemDetail}
              importedFileName={importedFileName}
              rundownTitle={store.importedRundown?.title ?? null}
              onEditableIntroChange={(value) => {
                if (!activeItemDetail.item) {
                  return
                }

                setStore((current) =>
                  updateEditablePlaylistIntro(current, {
                    baseSlug: activeItemDetail.item!.baseSlug,
                    value,
                  }),
                )
              }}
              onEditableTitleChange={(value) => {
                if (!activeItemDetail.item) {
                  return
                }

                setStore((current) =>
                  updateEditablePlaylistTitle(current, {
                    baseSlug: activeItemDetail.item!.baseSlug,
                    value,
                  }),
                )
              }}
            />

            <div className="workspace-stack">
              <ScenePreviewPanel scene={activeScene} />
              <SceneLayerEditorPanel
                scene={activeScene}
                onSceneChange={(scene) => {
                  setSceneDrafts((current) => ({
                    ...current,
                    [scene.id]: scene,
                  }))
                }}
              />
              <ChromaKeyPanel sceneId={activeScene?.id ?? null} />
              <ExportBatchPanel project={project} />
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
