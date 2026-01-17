/**
 * IPC channel name constants
 */

export const IPC_CHANNELS = {
  // File operations
  FILES_IMPORT: 'files:import',
  FILES_IMPORTED: 'files:imported',
  FILES_BROWSE_DIR: 'files:browse-dir',
  FILES_DIR_SELECTED: 'files:dir-selected',
  FILES_REVEAL: 'files:reveal',

  // FFmpeg operations
  FFMPEG_ANALYZE: 'ffmpeg:analyze',
  FFMPEG_WAVEFORM: 'ffmpeg:waveform',
  FFMPEG_START_QUEUE: 'ffmpeg:start-queue',
  FFMPEG_PROGRESS: 'ffmpeg:progress',
  FFMPEG_JOB_COMPLETE: 'ffmpeg:job-complete',
  FFMPEG_QUEUE_COMPLETE: 'ffmpeg:queue-complete',
  FFMPEG_CANCEL: 'ffmpeg:cancel',
  FFMPEG_PAUSE: 'ffmpeg:pause',
  FFMPEG_RESUME: 'ffmpeg:resume',

  // Settings
  SETTINGS_GET: 'settings:get',
  SETTINGS_SET: 'settings:set',
  SETTINGS_UPDATED: 'settings:updated',

  // Window
  WINDOW_MINIMIZE: 'window:minimize',
  WINDOW_MAXIMIZE: 'window:maximize',
  WINDOW_CLOSE: 'window:close',
} as const;

export type IpcChannel = (typeof IPC_CHANNELS)[keyof typeof IPC_CHANNELS];
