export function createExportState() {
    return {
        selectedSceneIds: [],
        status: 'idle',
        errorMessage: null,
    };
}
export function setExportSelection(state, selectedSceneIds) {
    return {
        ...state,
        selectedSceneIds: [...selectedSceneIds],
    };
}
export function selectExportScenes(scenes, state) {
    return scenes.filter((scene) => state.selectedSceneIds.includes(scene.id));
}
export function startExportRun(state) {
    return {
        ...state,
        status: 'running',
        errorMessage: null,
    };
}
export function finishExportRun(state) {
    return {
        ...state,
        status: 'completed',
        errorMessage: null,
    };
}
export function failExportRun(state, errorMessage) {
    return {
        ...state,
        status: 'failed',
        errorMessage,
    };
}
