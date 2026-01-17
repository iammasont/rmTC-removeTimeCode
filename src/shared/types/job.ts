/**
 * Processing job types
 */

export type JobStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';

export interface JobProgress {
  percent: number;
  fps: number;
  speed: string;
  timeRemaining: number; // seconds
  currentFrame: number;
  totalFrames: number;
}

export interface ProcessingJob {
  id: string;
  exportJobId: string;
  outputId: string;
  inputPath: string;
  outputPath: string;
  status: JobStatus;
  progress?: JobProgress;
  error?: string;
  startedAt?: number;
  completedAt?: number;
  outputSize?: number; // bytes
}

export interface ProcessingState {
  jobs: ProcessingJob[];
  currentJobId: string | null;
  isPaused: boolean;
  totalCompleted: number;
  totalFailed: number;
}
