import { BrowserWindow, shell } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { RENDERER_DIST, VITE_DEV_SERVER_URL } from './paths';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const preload = path.join(__dirname, '../preload/index.mjs');
const indexHtml = path.join(RENDERER_DIST, 'index.html');
export async function createMainWindow() {
    const window = new BrowserWindow({
        title: 'Lab Parallax',
        minWidth: 1024,
        minHeight: 720,
        webPreferences: {
            preload,
            contextIsolation: true,
            nodeIntegration: false,
        },
    });
    if (VITE_DEV_SERVER_URL) {
        await window.loadURL(VITE_DEV_SERVER_URL);
        window.webContents.openDevTools();
    }
    else {
        await window.loadFile(indexHtml);
    }
    window.webContents.on('did-finish-load', () => {
        window.webContents.send('lab:main-status', 'Electron main process connected.');
    });
    window.webContents.setWindowOpenHandler(({ url }) => {
        if (url.startsWith('https:')) {
            shell.openExternal(url);
        }
        return { action: 'deny' };
    });
    return window;
}
