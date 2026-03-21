import type { PlaylistItem } from './model'
import type { PlaylistStoreState } from '@app/store/playlist-store'

export type ActivePlaylistItemDetail = {
  item: PlaylistItem | null
  sourceSections: PlaylistItem['sources'] | null
  originalTitle: string
  editableTitle: string
  originalIntro: string
  editableIntro: string
  isDirty: boolean
}

export function selectPlaylistItemByBaseSlug(
  playlist: PlaylistItem[],
  baseSlug: string | null,
): PlaylistItem | null {
  if (!baseSlug) {
    return null
  }

  return playlist.find((item) => item.baseSlug === baseSlug) ?? null
}

export function selectActivePlaylistItemDetail(
  state: PlaylistStoreState,
): ActivePlaylistItemDetail {
  const item = selectPlaylistItemByBaseSlug(state.playlist, state.activeItemId)

  if (!item) {
    return {
      item: null,
      sourceSections: null,
      originalTitle: '',
      editableTitle: '',
      originalIntro: '',
      editableIntro: '',
      isDirty: false,
    }
  }

  return {
    item,
    sourceSections: item.sources,
    originalTitle: item.originalTitle,
    editableTitle: item.editableTitle,
    originalIntro: item.originalIntro,
    editableIntro: item.editableIntro,
    isDirty: state.isDirty,
  }
}
