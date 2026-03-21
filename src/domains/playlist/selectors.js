export function selectPlaylistItemByBaseSlug(playlist, baseSlug) {
    if (!baseSlug) {
        return null;
    }
    return playlist.find((item) => item.baseSlug === baseSlug) ?? null;
}
export function selectActivePlaylistItemDetail(state) {
    const item = selectPlaylistItemByBaseSlug(state.playlist, state.activeItemId);
    if (!item) {
        return {
            item: null,
            sourceSections: null,
            originalTitle: '',
            editableTitle: '',
            originalIntro: '',
            editableIntro: '',
            isDirty: false,
        };
    }
    return {
        item,
        sourceSections: item.sources,
        originalTitle: item.originalTitle,
        editableTitle: item.editableTitle,
        originalIntro: item.originalIntro,
        editableIntro: item.editableIntro,
        isDirty: state.isDirty,
    };
}
