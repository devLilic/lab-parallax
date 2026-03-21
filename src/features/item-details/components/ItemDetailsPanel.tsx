import type { ActivePlaylistItemDetail } from '@domains/playlist/selectors'

type ItemDetailsPanelProps = {
  detail: ActivePlaylistItemDetail
  importedFileName: string | null
  rundownTitle: string | null
  onEditableTitleChange: (value: string) => void
  onEditableIntroChange: (value: string) => void
}

export function ItemDetailsPanel({
  detail,
  importedFileName,
  rundownTitle,
  onEditableTitleChange,
  onEditableIntroChange,
}: ItemDetailsPanelProps) {
  if (!detail.item) {
    return (
      <section className="workspace-card workspace-card--detail">
        <div className="workspace-card__header">
          <p className="workspace-card__eyebrow">Details</p>
          <h2>Item Editor</h2>
        </div>

        <p className="workspace-card__empty">
          Import a rundown and pick a playlist item to edit its title and intro.
        </p>
      </section>
    )
  }

  return (
    <section className="workspace-card workspace-card--detail">
      <div className="workspace-card__header">
        <p className="workspace-card__eyebrow">Details</p>
        <h2>{detail.item.baseSlug}</h2>
      </div>

      <dl className="detail-meta">
        <div>
          <dt>Rundown</dt>
          <dd>{rundownTitle ?? 'Unknown rundown'}</dd>
        </div>
        <div>
          <dt>File</dt>
          <dd>{importedFileName ?? 'Imported in memory'}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>{detail.isDirty ? 'Edited locally' : 'Clean'}</dd>
        </div>
      </dl>

      <div className="field-group">
        <label className="field-group__label" htmlFor="playlist-item-title">
          Editable Title
        </label>
        <input
          id="playlist-item-title"
          className="field-control"
          type="text"
          value={detail.editableTitle}
          onChange={(event) => onEditableTitleChange(event.currentTarget.value)}
        />
        <p className="field-group__hint">Original: {detail.originalTitle || 'No original title available'}</p>
      </div>

      <div className="field-group">
        <label className="field-group__label" htmlFor="playlist-item-intro">
          Editable Intro
        </label>
        <textarea
          id="playlist-item-intro"
          className="field-control field-control--textarea"
          value={detail.editableIntro}
          onChange={(event) => onEditableIntroChange(event.currentTarget.value)}
        />
        <p className="field-group__hint">
          Original: {detail.originalIntro || 'No original intro available'}
        </p>
      </div>

      <div className="source-grid">
        <article className="source-card">
          <h3>Attached Sources</h3>
          <p>{detail.sourceSections?.intro ? 'Intro attached' : 'No intro source'}</p>
          <p>{detail.sourceSections?.beta ? 'Beta attached' : 'No beta source'}</p>
          <p>{detail.sourceSections?.off ? 'Off attached' : 'No off source'}</p>
          <p>{detail.sourceSections?.live ? 'Live attached' : 'No live source'}</p>
          <p>{detail.sourceSections?.snc ? 'Sync attached' : 'No sync source'}</p>
        </article>
      </div>
    </section>
  )
}
