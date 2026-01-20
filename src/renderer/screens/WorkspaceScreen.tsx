import { useCallback } from 'react';
import { useAppStore } from '../store';
import { VideoQueue } from '../components/workspace/VideoQueue';
import { VideoPreview } from '../components/workspace/VideoPreview';
import { AudioChannels } from '../components/workspace/AudioChannels';
import { ExportQueue } from '../components/workspace/ExportQueue';
import { DEFAULT_PRESET, DEFAULT_SCALE, DEFAULT_SUFFIX } from '../../shared/constants/presets';

export function WorkspaceScreen() {
  const {
    videos,
    activeVideoId,
    leftSidebarCollapsed,
    rightSidebarCollapsed,
    toggleLeftSidebar,
    toggleRightSidebar,
    setScreen,
    addToExportQueue,
    updateVideo,
    exportQueue,
  } = useAppStore();

  const activeVideo = videos.find((v) => v.id === activeVideoId);

  const handleAddToQueue = useCallback(() => {
    if (!activeVideo) return;

    // Mark video as configured
    updateVideo(activeVideo.id, { configured: true });

    // Check if this video is already in the queue
    const existingJob = exportQueue.find((j) => j.videoId === activeVideo.id);
    if (existingJob) return;

    // Add to export queue with default output
    addToExportQueue({
      id: `job-${Date.now()}`,
      videoId: activeVideo.id,
      videoName: activeVideo.name,
      keepChannel: activeVideo.keepChannel,
      outputs: [
        {
          id: `output-${Date.now()}`,
          preset: DEFAULT_PRESET,
          scale: DEFAULT_SCALE,
          suffix: DEFAULT_SUFFIX,
          outputDir: '',
        },
      ],
    });
  }, [activeVideo, addToExportQueue, updateVideo, exportQueue]);

  const handleStartProcessing = useCallback(() => {
    if (exportQueue.length > 0) {
      setScreen('processing');
    }
  }, [exportQueue, setScreen]);

  return (
    <div className="screen workspace-screen">
      {/* Left Sidebar: Video Queue */}
      <div className={`sidebar sidebar-left ${leftSidebarCollapsed ? 'collapsed' : ''}`}>
        <div
          className="sidebar-header"
          onClick={(e) => {
            if (e.target === e.currentTarget) toggleLeftSidebar();
          }}
        >
          Video Queue
          <button
            className="collapse-btn"
            onClick={(e) => {
              e.stopPropagation();
              toggleLeftSidebar();
            }}
          >
            {leftSidebarCollapsed ? '▶' : '◀'}
          </button>
        </div>
        <div className="sidebar-content">
          <VideoQueue />
        </div>
      </div>

      {/* Center: Workspace */}
      <div className="workspace-center">
        <div className="workspace-header">
          <button className="back-btn" onClick={() => setScreen('dropzone')}>
            ← Back
          </button>
          <div className="current-file-name">{activeVideo?.name || 'No file selected'}</div>
        </div>

        <VideoPreview video={activeVideo} />

        <AudioChannels video={activeVideo} />

        <button
          className="add-to-queue-btn"
          onClick={handleAddToQueue}
          disabled={!activeVideo || exportQueue.some((j) => j.videoId === activeVideo.id)}
        >
          {exportQueue.some((j) => j.videoId === activeVideo?.id)
            ? '✓ Added to Queue'
            : 'Add to Export Queue →'}
        </button>
      </div>

      {/* Right Sidebar: Export Queue */}
      <div className={`sidebar sidebar-right ${rightSidebarCollapsed ? 'collapsed' : ''}`}>
        <div
          className="sidebar-header"
          onClick={(e) => {
            if (e.target === e.currentTarget) toggleRightSidebar();
          }}
        >
          Export Queue
          <button
            className="collapse-btn"
            onClick={(e) => {
              e.stopPropagation();
              toggleRightSidebar();
            }}
          >
            {rightSidebarCollapsed ? '◀' : '▶'}
          </button>
        </div>
        <div className="sidebar-content">
          <ExportQueue />
        </div>
        <div className="queue-actions">
          <button className="queue-action-btn" disabled={exportQueue.length === 0}>
            Edit Selected
          </button>
          <button className="queue-action-btn" disabled={exportQueue.length === 0}>
            Set Location...
          </button>
          <button
            className="queue-action-btn primary"
            onClick={handleStartProcessing}
            disabled={exportQueue.length === 0}
          >
            Process All
          </button>
        </div>
      </div>
    </div>
  );
}
