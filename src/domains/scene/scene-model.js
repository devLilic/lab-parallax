function createEmptyMovementScript() {
    return {
        format: 'parallax-motion-v1',
        version: 1,
        timeline: [],
    };
}
function createDefaultLayer(name) {
    return {
        name,
        prompt: '',
        assetPath: '',
        movement: createEmptyMovementScript(),
    };
}
export function createParallaxSceneFromPlaylistItem(item) {
    return {
        id: item.baseSlug,
        title: item.editableTitle,
        sourceItemId: item.baseSlug,
        layers: [
            createDefaultLayer('background'),
            createDefaultLayer('main'),
            createDefaultLayer('details'),
        ],
    };
}
