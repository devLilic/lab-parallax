import type { PlaylistItem } from '@domains/playlist'

type PlaylistBrowserPanelProps = {
  activeItemId: string | null
  items: PlaylistItem[]
  onSelectItem: (baseSlug: string) => void
}

export function PlaylistBrowserPanel({
  activeItemId,
  items,
  onSelectItem,
}: PlaylistBrowserPanelProps) {
  return (
    <section className="workspace-card workspace-card--grow">
      <div className="workspace-card__header">
        <p className="workspace-card__eyebrow">Playlist</p>
        <h2>Items</h2>
      </div>

      {items.length ? (
        <div className="playlist-list" role="list" aria-label="Playlist items">
          {items.map((item, index) => {
            const isActive = item.baseSlug === activeItemId

            return (
              <button
                key={item.baseSlug}
                className={`playlist-list__item${isActive ? ' playlist-list__item--active' : ''}`}
                type="button"
                onClick={() => onSelectItem(item.baseSlug)}
              >
                <span className="playlist-list__index">{String(index + 1).padStart(2, '0')}</span>
                <span className="playlist-list__content">
                  <strong>{item.editableTitle || item.title || item.baseSlug}</strong>
                  <small>{item.baseSlug}</small>
                </span>
              </button>
            )
          })}
        </div>
      ) : (
        <p className="workspace-card__empty">
          No playlist items yet. Import an HTM rundown to begin.
        </p>
      )}
    </section>
  )
}
