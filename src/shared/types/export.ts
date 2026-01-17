/**
 * Export configuration types
 */

import type { PresetId, ScaleOption } from '../constants/presets';

export interface OutputConfig {
  id: string;
  preset: PresetId;
  scale: ScaleOption;
  suffix: string;
  outputDir: string;
}

export interface ExportJob {
  id: string;
  videoId: string;
  videoPath: string;
  videoName: string;
  keepChannel: 'L' | 'R';
  outputs: OutputConfig[];
}

export interface ExportQueueItem {
  job: ExportJob;
  selected: boolean;
  expanded: boolean;
}
