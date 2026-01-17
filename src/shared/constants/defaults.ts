/**
 * Default application settings
 */

import { DEFAULT_PRESET, DEFAULT_SCALE, DEFAULT_SUFFIX } from './presets';

export const DEFAULT_SETTINGS = {
  // Export defaults
  defaultPreset: DEFAULT_PRESET,
  defaultScale: DEFAULT_SCALE,
  defaultSuffix: DEFAULT_SUFFIX,
  defaultOutputDir: '', // Empty = same as input file

  // Processing
  concurrentJobs: 1, // Process one job at a time by default

  // UI
  theme: 'dark' as const,
  leftSidebarCollapsed: false,
  rightSidebarCollapsed: false,

  // Window
  windowBounds: {
    width: 1280,
    height: 800,
  },
};

export const SUPPORTED_VIDEO_EXTENSIONS = [
  '.mov',
  '.mp4',
  '.m4v',
  '.avi',
  '.mkv',
  '.webm',
  '.mxf',
  '.ts',
  '.mts',
];

export const WAVEFORM_SAMPLES = 100; // Number of samples for waveform display
