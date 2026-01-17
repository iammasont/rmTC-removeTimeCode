/**
 * IPC message types for main <-> renderer communication
 */

import type { VideoFile, VideoMetadata } from './video';
import type { ExportJob } from './export';
import type { JobProgress, ProcessingJob } from './job';

// File operations
export interface ImportFilesRequest {
  paths?: string[]; // If provided, import these paths; otherwise open dialog
}

export interface ImportFilesResponse {
  files: VideoFile[];
  errors?: Array<{ path: string; error: string }>;
}

// FFmpeg operations
export interface AnalyzeAudioRequest {
  videoId: string;
  path: string;
}

export interface AnalyzeAudioResponse {
  videoId: string;
  waveforms: {
    L: number[];
    R: number[];
  };
}

export interface StartJobRequest {
  job: ExportJob;
}

export interface JobProgressUpdate {
  jobId: string;
  outputId: string;
  progress: JobProgress;
}

export interface JobCompleteUpdate {
  jobId: string;
  outputId: string;
  success: boolean;
  outputPath?: string;
  outputSize?: number;
  error?: string;
}

// Settings
export interface AppSettings {
  defaultOutputDir: string;
  defaultPreset: string;
  defaultScale: string;
  defaultSuffix: string;
  concurrentJobs: number;
  theme: 'dark' | 'light';
}

// Type-safe channel definitions
export const IpcChannels = {
  // Files
  FILES_IMPORT: 'files:import',
  FILES_IMPORTED: 'files:imported',
  FILES_BROWSE_DIR: 'files:browse-dir',
  FILES_DIR_SELECTED: 'files:dir-selected',

  // FFmpeg
  FFMPEG_ANALYZE: 'ffmpeg:analyze',
  FFMPEG_WAVEFORM: 'ffmpeg:waveform',
  FFMPEG_START_JOB: 'ffmpeg:start-job',
  FFMPEG_PROGRESS: 'ffmpeg:progress',
  FFMPEG_COMPLETE: 'ffmpeg:complete',
  FFMPEG_CANCEL: 'ffmpeg:cancel',
  FFMPEG_PAUSE: 'ffmpeg:pause',
  FFMPEG_RESUME: 'ffmpeg:resume',

  // Settings
  SETTINGS_GET: 'settings:get',
  SETTINGS_VALUE: 'settings:value',
  SETTINGS_SET: 'settings:set',
} as const;
