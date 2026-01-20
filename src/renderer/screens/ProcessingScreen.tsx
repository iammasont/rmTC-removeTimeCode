import { useState } from 'react';
import { useAppStore } from '../store';
import { ProcessingList } from '../components/processing/ProcessingList';

export function ProcessingScreen() {
  const {
    videos,
    exportQueue,
    leftSidebarCollapsed,
    toggleLeftSidebar,
    setScreen,
    clearExportQueue,
  } = useAppStore();

  const [isComplete, setIsComplete] = useState(false);

  const handleCancel = () => {
    // TODO: Cancel FFmpeg processing
    setScreen('workspace');
  };

  const handlePause = () => {
    // TODO: Pause FFmpeg processing
  };

  const handleShowInFolder = () => {
    // TODO: Open file location
    if (window.electronAPI) {
      // window.electronAPI.files.reveal(outputPath);
    }
  };

  const handleProcessMore = () => {
    clearExportQueue();
    setScreen('workspace');
  };

  // Calculate total outputs
  const totalOutputs = exportQueue.reduce((sum, job) => sum + job.outputs.length, 0);

  return (
    <div className="screen workspace-screen">
      {/* Left Sidebar: Video Queue (disabled during processing) */}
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
          {videos.map((video) => (
            <div key={video.id} className="video-queue-item">
              <input type="radio" name="video" disabled />
              <div className="video-info">
                <div className="video-name">{video.name}</div>
                <div className="video-duration">
                  {video.duration ? formatDuration(video.duration) : '--:--'}
                </div>
              </div>
              <span className="video-status">{video.configured ? '✓' : ''}</span>
            </div>
          ))}
          <button className="add-video-btn" disabled>
            + Add More Files
          </button>
        </div>
      </div>

      {/* Center: Dimmed Workspace */}
      <div className="workspace-center dimmed">
        <div className="workspace-header">
          <button className="back-btn">← Back</button>
          <div className="current-file-name">Processing...</div>
        </div>
        <div className="video-preview-container">
          <div className="video-placeholder">🎬</div>
        </div>
      </div>

      {/* Processing Sidebar */}
      <div className="processing-sidebar">
        {isComplete ? (
          <div className="complete-screen">
            <div className="complete-icon">✓</div>
            <div className="complete-title">All Complete!</div>
            <div className="complete-stats">
              {exportQueue.length} files → {totalOutputs} outputs
              <br />
              Total size: --
              <br />
              Time elapsed: --
            </div>
            <div className="complete-actions">
              <button className="complete-btn" onClick={handleShowInFolder}>
                Show in Folder
              </button>
              <button className="complete-btn secondary" onClick={handleProcessMore}>
                Process More Files
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="processing-header">
              <div className="processing-title">Processing...</div>
              <div className="processing-subtitle">0 of {totalOutputs} outputs complete</div>
            </div>
            <div className="processing-content">
              <ProcessingList />
            </div>
            <div className="processing-controls">
              <button className="processing-control-btn" onClick={handlePause}>
                Pause
              </button>
              <button className="processing-control-btn" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
