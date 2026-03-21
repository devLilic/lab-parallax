import { app, BrowserWindow, ipcMain } from 'electron';
import os from 'node:os';
import './paths';
import { processChromaFinal, processChromaPreview } from './chroma-processing';
import { createMainWindow } from './create-main-window';
import { exportSelectedScenes } from './export-scenes';
if (os.release().startsWith('6.1'))
    app.disableHardwareAcceleration();
if (process.platform === 'win32')
    app.setAppUserModelId(app.getName());
if (!app.requestSingleInstanceLock()) {
    app.quit();
    process.exit(0);
}
let win = null;
async function createWindow() {
    win = await createMainWindow();
}
ipcMain.handle('lab:ping', () => 'Electron preload bridge ready.');
ipcMain.handle('lab:process-chroma-preview', async (_event, input) => processChromaPreview(input));
ipcMain.handle('lab:process-chroma-final', async (_event, input) => processChromaFinal(input));
ipcMain.handle('lab:export-selected-scenes', async (_event, input) => exportSelectedScenes({
    ...input,
    win,
}));
app.whenReady().then(createWindow);
app.on('window-all-closed', () => {
    win = null;
    if (process.platform !== 'darwin')
        app.quit();
});
app.on('second-instance', () => {
    if (win) {
        if (win.isMinimized())
            win.restore();
        win.focus();
    }
});
app.on('activate', () => {
    const allWindows = BrowserWindow.getAllWindows();
    if (allWindows.length) {
        allWindows[0].focus();
    }
    else {
        createWindow();
    }
});
