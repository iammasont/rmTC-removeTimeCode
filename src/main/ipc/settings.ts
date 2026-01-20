import { ipcMain, app } from 'electron';
import * as fs from 'fs';
import * as path from 'path';
import { IPC_CHANNELS } from '../../shared/constants/channels';
import { DEFAULT_SETTINGS } from '../../shared/constants/defaults';
import type { AppSettings } from '../../shared/types/ipc';

const SETTINGS_FILE = 'settings.json';

function getSettingsPath(): string {
  return path.join(app.getPath('userData'), SETTINGS_FILE);
}

function loadSettings(): AppSettings {
  try {
    const settingsPath = getSettingsPath();
    if (fs.existsSync(settingsPath)) {
      const data = fs.readFileSync(settingsPath, 'utf-8');
      return { ...DEFAULT_SETTINGS, ...JSON.parse(data) };
    }
  } catch (err) {
    console.error('Failed to load settings:', err);
  }
  return DEFAULT_SETTINGS as AppSettings;
}

function saveSettings(settings: Partial<AppSettings>): void {
  try {
    const settingsPath = getSettingsPath();
    const current = loadSettings();
    const updated = { ...current, ...settings };
    fs.writeFileSync(settingsPath, JSON.stringify(updated, null, 2));
  } catch (err) {
    console.error('Failed to save settings:', err);
  }
}

export function registerSettingsHandlers(): void {
  ipcMain.handle(IPC_CHANNELS.SETTINGS_GET, async () => {
    return loadSettings();
  });

  ipcMain.handle(IPC_CHANNELS.SETTINGS_SET, async (_event, settings: Partial<AppSettings>) => {
    saveSettings(settings);
    return loadSettings();
  });
}
