/**
 * Video file and audio channel types
 */

export interface AudioChannel {
  id: 'L' | 'R';
  label: string;
  waveform?: number[]; // Normalized amplitude values 0-1
}

export interface VideoFile {
  id: string;
  path: string;
  name: string;
  duration: number; // seconds
  width: number;
  height: number;
  frameRate: number;
  channels: AudioChannel[];
  configured: boolean; // Has user configured export settings
  thumbnail?: string; // Base64 or file path
}

export interface VideoMetadata {
  duration: number;
  width: number;
  height: number;
  frameRate: number;
  audioChannels: number;
  codec: string;
  container: string;
}
