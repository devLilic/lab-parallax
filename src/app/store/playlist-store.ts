import type { ImportedRundownFile } from '@domains/rundown'
import type { PlaylistItem } from '@domains/playlist'

export type PlaylistStoreState = {
  importedRundown: ImportedRundownFile | null
  playlist: PlaylistItem[]
  activeItemId: string | null
  isDirty: boolean
}

export function createPlaylistStoreState(): PlaylistStoreState {
  return {
    importedRundown: null,
    playlist: [],
    activeItemId: null,
    isDirty: false,
  }
}

export function importRundownIntoPlaylistStore(
  _state: PlaylistStoreState,
  payload: { rundown: ImportedRundownFile; playlist: PlaylistItem[] },
): PlaylistStoreState {
  return {
    importedRundown: payload.rundown,
    playlist: payload.playlist,
    activeItemId: payload.playlist[0]?.baseSlug ?? null,
    isDirty: false,
  }
}

export function selectActivePlaylistItem(
  state: PlaylistStoreState,
  baseSlug: string,
): PlaylistStoreState {
  if (!state.playlist.some((item) => item.baseSlug === baseSlug)) {
    return state
  }

  if (state.activeItemId === baseSlug) {
    return state
  }

  return {
    ...state,
    activeItemId: baseSlug,
  }
}

function updatePlaylistItem(
  state: PlaylistStoreState,
  baseSlug: string,
  updater: (item: PlaylistItem) => PlaylistItem,
): PlaylistStoreState {
  let changed = false

  const playlist = state.playlist.map((item) => {
    if (item.baseSlug !== baseSlug) {
      return item
    }

    const nextItem = updater(item)
    changed = changed || nextItem !== item
    return nextItem
  })

  if (!changed) {
    return state
  }

  return {
    ...state,
    playlist,
    isDirty: true,
  }
}

export function updateEditablePlaylistTitle(
  state: PlaylistStoreState,
  payload: { baseSlug: string; value: string },
): PlaylistStoreState {
  return updatePlaylistItem(state, payload.baseSlug, (item) => {
    if (item.editableTitle === payload.value) {
      return item
    }

    return {
      ...item,
      editableTitle: payload.value,
    }
  })
}

export function updateEditablePlaylistIntro(
  state: PlaylistStoreState,
  payload: { baseSlug: string; value: string },
): PlaylistStoreState {
  return updatePlaylistItem(state, payload.baseSlug, (item) => {
    if (item.editableIntro === payload.value) {
      return item
    }

    return {
      ...item,
      editableIntro: payload.value,
    }
  })
}
