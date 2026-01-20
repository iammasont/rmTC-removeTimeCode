import { useState, useCallback } from 'react';
import { useAppStore } from '../store';

// Declare the electron API type
declare global {
  interface Window {
    electronAPI: {
      files: {
        import: (paths?: string[]) => Promise<{
          files: Array<{ id: string; path: string; name: string }>;
          errors?: Array<{ path: string; error: string }>;
          canceled?: boolean;
        }>;
      };
    };
  }
}

export function DropZoneScreen() {
  const [isDragOver, setIsDragOver] = useState(false);
  const { addVideos, setScreen } = useAppStore();

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);

      const files = Array.from(e.dataTransfer.files);
      const paths = files.map((f) => f.path).filter(Boolean);

      if (paths.length > 0 && window.electronAPI) {
        const result = await window.electronAPI.files.import(paths);
        if (result.files.length > 0) {
          addVideos(result.files);
          setScreen('workspace');
        }
      }
    },
    [addVideos, setScreen]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleClick = useCallback(async () => {
    if (window.electronAPI) {
      const result = await window.electronAPI.files.import();
      if (!result.canceled && result.files.length > 0) {
        addVideos(result.files);
        setScreen('workspace');
      }
    }
  }, [addVideos, setScreen]);

  return (
    <div className="screen drop-zone-screen">
      <div
        className={`drop-zone ${isDragOver ? 'drag-over' : ''}`}
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <div className="drop-zone-icon">📁</div>
        <div className="drop-zone-text">Drop video files here</div>
        <div className="drop-zone-subtext">or click to browse</div>
        <div className="drop-zone-subtext" style={{ marginTop: 12 }}>
          Supports multiple files
        </div>
      </div>
      <button className="settings-btn">⚙️</button>
    </div>
  );
}
