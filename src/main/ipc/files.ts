import { ipcMain, dialog, shell } from 'electron';
import * as path from 'path';
import * as fs from 'fs';
import { IPC_CHANNELS } from '../../shared/constants/channels';
import { SUPPORTED_VIDEO_EXTENSIONS } from '../../shared/constants/defaults';

export function registerFileHandlers(): void {
  // Open file dialog to import videos
  ipcMain.handle(IPC_CHANNELS.FILES_IMPORT, async (_event, paths?: string[]) => {
    if (paths && paths.length > 0) {
      // Import provided paths directly
      return processFilePaths(paths);
    }

    // Open file dialog
    const result = await dialog.showOpenDialog({
      properties: ['openFile', 'multiSelections'],
      filters: [
        {
          name: 'Video Files',
          extensions: SUPPORTED_VIDEO_EXTENSIONS.map((ext) => ext.replace('.', '')),
        },
      ],
    });

    if (result.canceled || result.filePaths.length === 0) {
      return { files: [], canceled: true };
    }

    return processFilePaths(result.filePaths);
  });

  // Browse for output directory
  ipcMain.handle(IPC_CHANNELS.FILES_BROWSE_DIR, async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openDirectory', 'createDirectory'],
    });

    if (result.canceled || result.filePaths.length === 0) {
      return { path: null, canceled: true };
    }

    return { path: result.filePaths[0], canceled: false };
  });

  // Reveal file in finder/explorer
  ipcMain.handle(IPC_CHANNELS.FILES_REVEAL, async (_event, filePath: string) => {
    shell.showItemInFolder(filePath);
  });
}

interface FileInfo {
  id: string;
  path: string;
  name: string;
  size: number;
  exists: boolean;
}

function processFilePaths(paths: string[]): { files: FileInfo[]; errors: Array<{ path: string; error: string }> } {
  const files: FileInfo[] = [];
  const errors: Array<{ path: string; error: string }> = [];

  for (const filePath of paths) {
    try {
      const ext = path.extname(filePath).toLowerCase();
      if (!SUPPORTED_VIDEO_EXTENSIONS.includes(ext)) {
        errors.push({ path: filePath, error: `Unsupported file type: ${ext}` });
        continue;
      }

      const stats = fs.statSync(filePath);
      files.push({
        id: generateId(),
        path: filePath,
        name: path.basename(filePath),
        size: stats.size,
        exists: true,
      });
    } catch (err) {
      errors.push({ path: filePath, error: (err as Error).message });
    }
  }

  return { files, errors };
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
