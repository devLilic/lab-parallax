import { contextBridge, ipcRenderer } from 'electron';
contextBridge.exposeInMainWorld('labParallax', {
    ping: () => ipcRenderer.invoke('lab:ping'),
    processChromaPreview: (input) => ipcRenderer.invoke('lab:process-chroma-preview', input),
    processChromaFinal: (input) => ipcRenderer.invoke('lab:process-chroma-final', input),
    exportSelectedScenes: (input) => ipcRenderer.invoke('lab:export-selected-scenes', input),
    onMainStatus: (listener) => {
        const wrappedListener = (_event, message) => {
            listener(message);
        };
        ipcRenderer.on('lab:main-status', wrappedListener);
        return () => {
            ipcRenderer.off('lab:main-status', wrappedListener);
        };
    },
    onExportJobStatus: (listener) => {
        const wrappedListener = (_event, job) => {
            listener(job);
        };
        ipcRenderer.on('lab:export-job-status', wrappedListener);
        return () => {
            ipcRenderer.off('lab:export-job-status', wrappedListener);
        };
    },
});
