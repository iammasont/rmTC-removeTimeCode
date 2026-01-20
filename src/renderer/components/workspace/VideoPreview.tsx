interface VideoPreviewProps {
  video?: {
    id: string;
    name: string;
    duration: number;
    keepChannel: 'L' | 'R';
  };
}

export function VideoPreview({ video }: VideoPreviewProps) {
  const removedChannel = video?.keepChannel === 'L' ? 'R' : 'L';

  return (
    <div className="video-preview-container">
      <div className="video-placeholder">🎬</div>
      <div className="video-controls">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '0%' }} />
        </div>
        <div className="controls-row">
          <button className="control-btn">▶️</button>
          <button className="control-btn">🔊</button>
          <span className="time-display">
            00:00:00 / {video?.duration ? formatDuration(video.duration) : '--:--:--'}
          </span>
          {video && (
            <div className="preview-indicator">
              🎧 <span>Preview: {video.keepChannel} ({removedChannel} removed)</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function formatDuration(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
