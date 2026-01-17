/**
 * Export presets configuration
 */

export type PresetId =
  | 'h264-high'
  | 'h264-medium'
  | 'h264-web'
  | 'prores-422'
  | 'prores-422-hq'
  | 'prores-422-lt'
  | 'prores-422-proxy';

export type ScaleOption = '0.25' | '0.5' | '1' | '2';

export interface Preset {
  id: PresetId;
  name: string;
  codec: string;
  container: string;
  extension: string;
  ffmpegArgs: string[];
  description: string;
}

export const PRESETS: Record<PresetId, Preset> = {
  'h264-high': {
    id: 'h264-high',
    name: 'H.264 High Quality',
    codec: 'libx264',
    container: 'mp4',
    extension: '.mp4',
    ffmpegArgs: ['-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-c:a', 'aac', '-b:a', '192k'],
    description: 'Best quality H.264, larger file size',
  },
  'h264-medium': {
    id: 'h264-medium',
    name: 'H.264 Medium',
    codec: 'libx264',
    container: 'mp4',
    extension: '.mp4',
    ffmpegArgs: ['-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-c:a', 'aac', '-b:a', '128k'],
    description: 'Balanced quality and file size',
  },
  'h264-web': {
    id: 'h264-web',
    name: 'H.264 Web/Preview',
    codec: 'libx264',
    container: 'mp4',
    extension: '.mp4',
    ffmpegArgs: ['-c:v', 'libx264', '-preset', 'fast', '-crf', '28', '-c:a', 'aac', '-b:a', '96k'],
    description: 'Smaller files for web/preview',
  },
  'prores-422': {
    id: 'prores-422',
    name: 'ProRes 422',
    codec: 'prores_ks',
    container: 'mov',
    extension: '.mov',
    ffmpegArgs: ['-c:v', 'prores_ks', '-profile:v', '2', '-c:a', 'pcm_s16le'],
    description: 'Standard ProRes for editing',
  },
  'prores-422-hq': {
    id: 'prores-422-hq',
    name: 'ProRes 422 HQ',
    codec: 'prores_ks',
    container: 'mov',
    extension: '.mov',
    ffmpegArgs: ['-c:v', 'prores_ks', '-profile:v', '3', '-c:a', 'pcm_s16le'],
    description: 'High quality ProRes master',
  },
  'prores-422-lt': {
    id: 'prores-422-lt',
    name: 'ProRes 422 LT',
    codec: 'prores_ks',
    container: 'mov',
    extension: '.mov',
    ffmpegArgs: ['-c:v', 'prores_ks', '-profile:v', '1', '-c:a', 'pcm_s16le'],
    description: 'Lightweight ProRes for editing',
  },
  'prores-422-proxy': {
    id: 'prores-422-proxy',
    name: 'ProRes 422 Proxy',
    codec: 'prores_ks',
    container: 'mov',
    extension: '.mov',
    ffmpegArgs: ['-c:v', 'prores_ks', '-profile:v', '0', '-c:a', 'pcm_s16le'],
    description: 'Proxy quality for offline editing',
  },
};

export const SCALE_OPTIONS: Record<ScaleOption, { label: string; ffmpegScale: string }> = {
  '0.25': { label: '1/4', ffmpegScale: 'iw/4:ih/4' },
  '0.5': { label: '1/2', ffmpegScale: 'iw/2:ih/2' },
  '1': { label: '1x', ffmpegScale: '' }, // No scaling
  '2': { label: '2x', ffmpegScale: 'iw*2:ih*2' },
};

export const DEFAULT_PRESET: PresetId = 'h264-high';
export const DEFAULT_SCALE: ScaleOption = '1';
export const DEFAULT_SUFFIX = '_clean';
