# rmTC Architecture

## Overview

rmTC is an Electron desktop application for removing timecode audio channels from video files. It provides a batch processing workflow with preview capabilities and multiple export format support.

## Tech Stack

- **Runtime**: Electron (Node.js + Chromium)
- **UI Framework**: React 18 + TypeScript
- **State Management**: Zustand
- **Styling**: CSS Modules / Tailwind CSS
- **Video Processing**: FFmpeg (via ffmpeg-static)
- **Build Tool**: Vite (renderer) + esbuild (main)
- **Packaging**: electron-builder

## Application Flow

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   S1: Drop      │────▶│  S2: Workspace  │────▶│  S3: Processing │
│     Zone        │     │                 │     │                 │
└─────────────────┘     └─────────────────┘     └─────────────────┘
        │                       │                       │
   Import Files          Configure Jobs           FFmpeg Encode
                         Preview Audio            Progress Tracking
                         Select Channel           Batch Processing
```

## Directory Structure

```
src/
├── main/                    # Electron main process
│   ├── index.ts             # Main entry, window management
│   ├── ipc/                 # IPC handlers
│   │   ├── index.ts         # IPC channel registry
│   │   ├── files.ts         # File operations handlers
│   │   ├── ffmpeg.ts        # FFmpeg operation handlers
│   │   └── settings.ts      # Settings handlers
│   └── services/            # Main process services
│       ├── ffmpeg.ts        # FFmpeg wrapper service
│       ├── fileSystem.ts    # File system operations
│       ├── audioAnalyzer.ts # Audio waveform analysis
│       └── jobQueue.ts      # Processing queue manager
│
├── renderer/                # React UI (renderer process)
│   ├── App.tsx              # Root component
│   ├── main.tsx             # Renderer entry
│   ├── components/          # Reusable UI components
│   │   ├── common/          # Shared components
│   │   │   ├── Button.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── ProgressBar.tsx
│   │   ├── dropzone/        # Drop zone components
│   │   │   └── DropZone.tsx
│   │   ├── workspace/       # Workspace components
│   │   │   ├── VideoPreview.tsx
│   │   │   ├── AudioChannels.tsx
│   │   │   ├── VideoQueue.tsx
│   │   │   └── ExportQueue.tsx
│   │   ├── processing/      # Processing components
│   │   │   ├── ProcessingList.tsx
│   │   │   └── ProcessingItem.tsx
│   │   └── settings/        # Settings components
│   │       └── SettingsModal.tsx
│   ├── screens/             # Screen containers
│   │   ├── DropZoneScreen.tsx
│   │   ├── WorkspaceScreen.tsx
│   │   └── ProcessingScreen.tsx
│   ├── hooks/               # Custom React hooks
│   │   ├── useVideoPreview.ts
│   │   ├── useAudioAnalysis.ts
│   │   └── useJobQueue.ts
│   ├── store/               # Zustand stores
│   │   ├── index.ts
│   │   ├── videoStore.ts    # Video queue state
│   │   ├── exportStore.ts   # Export queue state
│   │   └── settingsStore.ts # App settings state
│   └── styles/              # Global styles
│       └── globals.css
│
├── shared/                  # Shared between main & renderer
│   ├── types/               # TypeScript types
│   │   ├── video.ts         # Video file types
│   │   ├── export.ts        # Export config types
│   │   ├── job.ts           # Processing job types
│   │   └── ipc.ts           # IPC message types
│   └── constants/           # Shared constants
│       ├── presets.ts       # Export presets (H.264, ProRes, etc.)
│       ├── channels.ts      # IPC channel names
│       └── defaults.ts      # Default settings
│
├── preload/                 # Preload scripts
│   └── index.ts             # Context bridge API
│
docs/                        # Documentation
scripts/                     # Build/dev scripts
```

## Module Responsibilities

### Main Process (`src/main/`)

The main process handles:
- Window lifecycle management
- Native file system access
- FFmpeg process spawning and management
- IPC message handling
- Application settings persistence

#### Services

| Service | Responsibility |
|---------|----------------|
| `ffmpeg.ts` | Spawn FFmpeg, parse progress, handle encoding |
| `fileSystem.ts` | File dialogs, path resolution, temp files |
| `audioAnalyzer.ts` | Extract audio waveform data for visualization |
| `jobQueue.ts` | Manage processing queue, concurrency, retries |

### Renderer Process (`src/renderer/`)

The renderer handles all UI rendering via React:

#### Screens

| Screen | Purpose |
|--------|---------|
| `DropZoneScreen` | Initial file import via drag-drop or file picker |
| `WorkspaceScreen` | Video preview, channel selection, export config |
| `ProcessingScreen` | Progress monitoring, pause/cancel controls |

#### Stores (Zustand)

| Store | State |
|-------|-------|
| `videoStore` | Imported video files, active video, metadata |
| `exportStore` | Export queue, output configurations |
| `settingsStore` | User preferences, default presets |

### Shared (`src/shared/`)

Type definitions and constants used by both processes:

```typescript
// Example: src/shared/types/video.ts
interface VideoFile {
  id: string;
  path: string;
  name: string;
  duration: number;
  channels: AudioChannel[];
  configured: boolean;
}

// Example: src/shared/types/export.ts
interface ExportConfig {
  videoId: string;
  keepChannel: 'L' | 'R';
  outputs: OutputConfig[];
}

interface OutputConfig {
  preset: PresetId;
  scale: ScaleOption;
  suffix: string;
  outputDir: string;
}
```

## IPC Communication

Communication between main and renderer uses typed channels:

```
Renderer                          Main
   │                                │
   │──── files:import ─────────────▶│ Open file dialog
   │◀─── files:imported ────────────│ Return file metadata
   │                                │
   │──── ffmpeg:analyze ───────────▶│ Analyze audio channels
   │◀─── ffmpeg:waveform ───────────│ Return waveform data
   │                                │
   │──── ffmpeg:start-job ─────────▶│ Start encoding job
   │◀─── ffmpeg:progress ───────────│ Progress updates (stream)
   │◀─── ffmpeg:complete ───────────│ Job completion
   │                                │
   │──── settings:get ─────────────▶│ Load settings
   │◀─── settings:value ────────────│ Return settings
   │──── settings:set ─────────────▶│ Save settings
```

## Export Presets

| Preset | Codec | Container | Use Case |
|--------|-------|-----------|----------|
| H.264 High | libx264 | .mp4 | Final delivery |
| H.264 Medium | libx264 | .mp4 | Balanced quality/size |
| H.264 Web | libx264 | .mp4 | Preview/streaming |
| ProRes 422 | prores_ks | .mov | Professional editing |
| ProRes 422 HQ | prores_ks | .mov | High quality master |
| ProRes 422 LT | prores_ks | .mov | Lightweight editing |
| ProRes 422 Proxy | prores_ks | .mov | Offline editing |

## FFmpeg Pipeline

```bash
# Basic channel removal (keep right channel, mono output)
ffmpeg -i input.mov -af "pan=mono|c0=FR" -c:v copy output.mov

# With re-encode and scale
ffmpeg -i input.mov \
  -af "pan=mono|c0=FR" \
  -vf "scale=iw/2:ih/2" \
  -c:v libx264 -preset medium -crf 18 \
  -c:a aac -b:a 192k \
  output.mp4
```

## Data Flow

```
┌──────────────┐
│  File Drop   │
└──────┬───────┘
       │
       ▼
┌──────────────┐     ┌──────────────┐
│  videoStore  │────▶│ audioAnalyzer│──▶ Waveform data
│  (files[])   │     └──────────────┘
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ User Config  │ ◀── Channel selection
│ (per video)  │ ◀── Output presets
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ exportStore  │
│ (queue[])    │
└──────┬───────┘
       │
       ▼
┌──────────────┐     ┌──────────────┐
│  jobQueue    │────▶│   FFmpeg     │──▶ Output files
│  (jobs[])    │     └──────────────┘
└──────────────┘
```

## Future Considerations

- **Multi-channel support**: Extend beyond stereo to support 5.1/7.1 audio
- **Video timecode removal**: OCR-based visual timecode removal
- **Batch presets**: Save and load configuration presets
- **Watch folders**: Auto-process files dropped in designated folders
- **GPU acceleration**: NVENC/VideoToolbox hardware encoding
