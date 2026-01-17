# rmTC - Remove TimeCode

A desktop application for removing timecode audio channels from video files. Built with Electron, React, and FFmpeg.

## Overview

rmTC helps video professionals remove timecode reference audio (typically recorded on one stereo channel) from video files. It provides:

- **Batch processing** - Handle multiple files in a single session
- **Audio preview** - Listen to each channel before processing
- **Multiple outputs** - Export to various formats (H.264, ProRes) with different scales
- **Queue management** - Configure and process multiple export jobs

## Project Status

🚧 **Under Development**

## Features

- Drag-and-drop file import
- Visual audio waveform display per channel
- Channel selection (keep L or R)
- Export presets: H.264 (High/Medium/Web), ProRes (422/HQ/LT/Proxy)
- Output scaling: 1/4x, 1/2x, 1x, 2x
- Batch processing with progress tracking
- Pause/resume/cancel processing

## Tech Stack

- **Electron** - Desktop runtime
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Zustand** - State management
- **Vite** - Build tool
- **FFmpeg** - Video/audio processing

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Build for production
npm run build

# Package for distribution
npm run package
```

## Project Structure

```
src/
├── main/           # Electron main process
├── renderer/       # React UI
├── shared/         # Shared types & constants
└── preload/        # Context bridge
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for detailed architecture documentation.

## License

MIT
