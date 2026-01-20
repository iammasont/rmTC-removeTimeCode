import { create } from 'zustand';
import type { Screen } from '../App';

interface VideoFile {
  id: string;
  path: string;
  name: string;
  duration: number;
  configured: boolean;
  keepChannel: 'L' | 'R';
  waveformL?: number[];
  waveformR?: number[];
}

interface OutputConfig {
  id: string;
  preset: string;
  scale: string;
  suffix: string;
  outputDir: string;
}

interface ExportJob {
  id: string;
  videoId: string;
  videoName: string;
  keepChannel: 'L' | 'R';
  outputs: OutputConfig[];
  expanded: boolean;
}

interface AppState {
  // Screen navigation
  currentScreen: Screen;
  setScreen: (screen: Screen) => void;

  // Video queue
  videos: VideoFile[];
  activeVideoId: string | null;
  addVideos: (files: Array<{ id: string; path: string; name: string }>) => void;
  setActiveVideo: (id: string) => void;
  updateVideo: (id: string, updates: Partial<VideoFile>) => void;
  removeVideo: (id: string) => void;

  // Export queue
  exportQueue: ExportJob[];
  addToExportQueue: (job: Omit<ExportJob, 'expanded'>) => void;
  updateExportJob: (id: string, updates: Partial<ExportJob>) => void;
  removeFromExportQueue: (id: string) => void;
  toggleJobExpanded: (id: string) => void;
  addOutputToJob: (jobId: string, output: OutputConfig) => void;
  updateOutput: (jobId: string, outputId: string, updates: Partial<OutputConfig>) => void;
  removeOutput: (jobId: string, outputId: string) => void;
  clearExportQueue: () => void;

  // UI state
  leftSidebarCollapsed: boolean;
  rightSidebarCollapsed: boolean;
  toggleLeftSidebar: () => void;
  toggleRightSidebar: () => void;

  // Processing state
  isProcessing: boolean;
  processingProgress: Record<string, number>;
  setProcessing: (processing: boolean) => void;
  setProgress: (outputId: string, progress: number) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Screen navigation
  currentScreen: 'dropzone',
  setScreen: (screen) => set({ currentScreen: screen }),

  // Video queue
  videos: [],
  activeVideoId: null,
  addVideos: (files) =>
    set((state) => ({
      videos: [
        ...state.videos,
        ...files.map((f) => ({
          ...f,
          duration: 0,
          configured: false,
          keepChannel: 'R' as const,
        })),
      ],
      activeVideoId: state.activeVideoId || files[0]?.id || null,
    })),
  setActiveVideo: (id) => set({ activeVideoId: id }),
  updateVideo: (id, updates) =>
    set((state) => ({
      videos: state.videos.map((v) => (v.id === id ? { ...v, ...updates } : v)),
    })),
  removeVideo: (id) =>
    set((state) => ({
      videos: state.videos.filter((v) => v.id !== id),
      activeVideoId: state.activeVideoId === id ? state.videos[0]?.id || null : state.activeVideoId,
    })),

  // Export queue
  exportQueue: [],
  addToExportQueue: (job) =>
    set((state) => ({
      exportQueue: [...state.exportQueue, { ...job, expanded: true }],
    })),
  updateExportJob: (id, updates) =>
    set((state) => ({
      exportQueue: state.exportQueue.map((j) => (j.id === id ? { ...j, ...updates } : j)),
    })),
  removeFromExportQueue: (id) =>
    set((state) => ({
      exportQueue: state.exportQueue.filter((j) => j.id !== id),
    })),
  toggleJobExpanded: (id) =>
    set((state) => ({
      exportQueue: state.exportQueue.map((j) => (j.id === id ? { ...j, expanded: !j.expanded } : j)),
    })),
  addOutputToJob: (jobId, output) =>
    set((state) => ({
      exportQueue: state.exportQueue.map((j) =>
        j.id === jobId ? { ...j, outputs: [...j.outputs, output] } : j
      ),
    })),
  updateOutput: (jobId, outputId, updates) =>
    set((state) => ({
      exportQueue: state.exportQueue.map((j) =>
        j.id === jobId
          ? {
              ...j,
              outputs: j.outputs.map((o) => (o.id === outputId ? { ...o, ...updates } : o)),
            }
          : j
      ),
    })),
  removeOutput: (jobId, outputId) =>
    set((state) => ({
      exportQueue: state.exportQueue.map((j) =>
        j.id === jobId ? { ...j, outputs: j.outputs.filter((o) => o.id !== outputId) } : j
      ),
    })),
  clearExportQueue: () => set({ exportQueue: [] }),

  // UI state
  leftSidebarCollapsed: false,
  rightSidebarCollapsed: false,
  toggleLeftSidebar: () => set((state) => ({ leftSidebarCollapsed: !state.leftSidebarCollapsed })),
  toggleRightSidebar: () => set((state) => ({ rightSidebarCollapsed: !state.rightSidebarCollapsed })),

  // Processing state
  isProcessing: false,
  processingProgress: {},
  setProcessing: (processing) => set({ isProcessing: processing }),
  setProgress: (outputId, progress) =>
    set((state) => ({
      processingProgress: { ...state.processingProgress, [outputId]: progress },
    })),
}));
