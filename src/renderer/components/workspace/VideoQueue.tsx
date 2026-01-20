import { useAppStore } from '../../store';

export function VideoQueue() {
  const { videos, activeVideoId, setActiveVideo, setScreen } = useAppStore();

  const handleAddMore = () => {
    setScreen('dropzone');
  };

  return (
    <>
      {videos.map((video) => (
        <div
          key={video.id}
          className={`video-queue-item ${video.id === activeVideoId ? 'active' : ''}`}
          onClick={() => setActiveVideo(video.id)}
        >
          <input type="radio" name="video" checked={video.id === activeVideoId} readOnly />
          <div className="video-info">
            <div className="video-name">{video.name}</div>
            <div className="video-duration">
              {video.duration ? formatDuration(video.duration) : '--:--'}
            </div>
          </div>
          <span className="video-status">{video.configured ? '✓' : ''}</span>
        </div>
      ))}
      <button className="add-video-btn" onClick={handleAddMore}>
        + Add More Files
      </button>
    </>
  );
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
