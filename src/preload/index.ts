import { contextBridge, ipcRenderer } from 'electron';
import { IPC_CHANNELS } from '../shared/constants/channels';
import type { AppSettings } from '../shared/types/ipc';

// Expose protected methods that allow the renderer process to use
// ipcRenderer without exposing the entire object
const electronAPI = {
  // File operations
  files: {
    import: (paths?: string[]) => ipcRenderer.invoke(IPC_CHANNELS.FILES_IMPORT, paths),
    browseDirectory: () => ipcRenderer.invoke(IPC_CHANNELS.FILES_BROWSE_DIR),
    reveal: (filePath: string) => ipcRenderer.invoke(IPC_CHANNELS.FILES_REVEAL, filePath),
  },

  // Settings
  settings: {
    get: () => ipcRenderer.invoke(IPC_CHANNELS.SETTINGS_GET),
    set: (settings: Partial<AppSettings>) => ipcRenderer.invoke(IPC_CHANNELS.SETTINGS_SET, settings),
  },

  // FFmpeg operations (to be implemented)
  ffmpeg: {
    analyze: (videoId: string, path: string) =>
      ipcRenderer.invoke(IPC_CHANNELS.FFMPEG_ANALYZE, { videoId, path }),
    startQueue: (jobs: unknown[]) => ipcRenderer.invoke(IPC_CHANNELS.FFMPEG_START_QUEUE, jobs),
    cancel: () => ipcRenderer.invoke(IPC_CHANNELS.FFMPEG_CANCEL),
    pause: () => ipcRenderer.invoke(IPC_CHANNELS.FFMPEG_PAUSE),
    resume: () => ipcRenderer.invoke(IPC_CHANNELS.FFMPEG_RESUME),
    onProgress: (callback: (data: unknown) => void) => {
      const handler = (_event: Electron.IpcRendererEvent, data: unknown) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.FFMPEG_PROGRESS, handler);
      return () => ipcRenderer.removeListener(IPC_CHANNELS.FFMPEG_PROGRESS, handler);
    },
    onJobComplete: (callback: (data: unknown) => void) => {
      const handler = (_event: Electron.IpcRendererEvent, data: unknown) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.FFMPEG_JOB_COMPLETE, handler);
      return () => ipcRenderer.removeListener(IPC_CHANNELS.FFMPEG_JOB_COMPLETE, handler);
    },
    onQueueComplete: (callback: (data: unknown) => void) => {
      const handler = (_event: Electron.IpcRendererEvent, data: unknown) => callback(data);
      ipcRenderer.on(IPC_CHANNELS.FFMPEG_QUEUE_COMPLETE, handler);
      return () => ipcRenderer.removeListener(IPC_CHANNELS.FFMPEG_QUEUE_COMPLETE, handler);
    },
  },

  // Platform info
  platform: process.platform,
};

contextBridge.exposeInMainWorld('electronAPI', electronAPI);

// Type declaration for renderer
export type ElectronAPI = typeof electronAPI;
