import { useAppStore } from '../../store';

interface AudioChannelsProps {
  video?: {
    id: string;
    keepChannel: 'L' | 'R';
    waveformL?: number[];
    waveformR?: number[];
  };
}

export function AudioChannels({ video }: AudioChannelsProps) {
  const updateVideo = useAppStore((state) => state.updateVideo);

  const handleSelectChannel = (channel: 'L' | 'R') => {
    if (video) {
      updateVideo(video.id, { keepChannel: channel });
    }
  };

  // Generate placeholder waveform if not available
  const waveformL = video?.waveformL || generatePlaceholderWaveform(12, true);
  const waveformR = video?.waveformR || generatePlaceholderWaveform(12, false);

  const isLeftKept = video?.keepChannel === 'L';

  return (
    <div className="audio-channels">
      <div
        className={`audio-channel ${isLeftKept ? 'active' : 'removed'}`}
        onClick={() => handleSelectChannel('L')}
      >
        <input type="radio" name="channel" checked={!isLeftKept} readOnly />
        <div className="channel-label">L:</div>
        <div className="waveform">
          <div className="waveform-bars">
            {waveformL.map((height, i) => (
              <div key={i} className="waveform-bar" style={{ height: `${height * 100}%` }} />
            ))}
          </div>
        </div>
        {isLeftKept && <span className="channel-indicator">🎧</span>}
      </div>

      <div
        className={`audio-channel ${!isLeftKept ? 'active' : 'removed'}`}
        onClick={() => handleSelectChannel('R')}
      >
        <input type="radio" name="channel" checked={isLeftKept} readOnly />
        <div className="channel-label">R:</div>
        <div className="waveform">
          <div className="waveform-bars">
            {waveformR.map((height, i) => (
              <div key={i} className="waveform-bar" style={{ height: `${height * 100}%` }} />
            ))}
          </div>
        </div>
        {!isLeftKept && <span className="channel-indicator">🎧</span>}
      </div>
    </div>
  );
}

// Generate a placeholder waveform for demo purposes
function generatePlaceholderWaveform(samples: number, isTimecode: boolean): number[] {
  if (isTimecode) {
    // Timecode channel: more uniform amplitude (beeps)
    return Array(samples).fill(0.8);
  }
  // Audio channel: varying amplitude
  return Array(samples)
    .fill(0)
    .map(() => 0.2 + Math.random() * 0.6);
}
