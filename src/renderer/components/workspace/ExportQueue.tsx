import { useAppStore } from '../../store';
import { PRESETS, SCALE_OPTIONS, type PresetId, type ScaleOption } from '../../../shared/constants/presets';

export function ExportQueue() {
  const { exportQueue, toggleJobExpanded, updateOutput, addOutputToJob, removeOutput } = useAppStore();

  if (exportQueue.length === 0) {
    return (
      <div className="export-queue-empty">
        <div className="export-queue-empty-icon">📦</div>
        <div className="export-queue-empty-text">
          Queue is empty
          <br />
          <br />
          Add files to queue by
          <br />
          configuring and clicking
          <br />
          the button in workspace
        </div>
      </div>
    );
  }

  const handleAddOutput = (jobId: string) => {
    addOutputToJob(jobId, {
      id: `output-${Date.now()}`,
      preset: 'h264-high',
      scale: '1',
      suffix: '_clean',
      outputDir: '',
    });
  };

  return (
    <>
      {exportQueue.map((job) => (
        <div key={job.id} className={`queue-file ${job.expanded ? 'expanded' : ''}`}>
          <div className="queue-file-header" onClick={() => toggleJobExpanded(job.id)}>
            <input
              type="checkbox"
              className="queue-file-checkbox"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="queue-file-info">
              <div className="queue-file-name">{job.videoName}</div>
              <div className="queue-file-meta">
                Remove: {job.keepChannel === 'L' ? 'Right' : 'Left'} • {job.outputs.length} output
                {job.outputs.length !== 1 ? 's' : ''}
              </div>
            </div>
            <span className="expand-icon">▶</span>
          </div>
          <div className="queue-outputs">
            {job.outputs.map((output, index) => (
              <OutputEditor
                key={output.id}
                output={output}
                index={index}
                jobId={job.id}
                videoName={job.videoName}
                onUpdate={(updates) => updateOutput(job.id, output.id, updates)}
                onRemove={() => removeOutput(job.id, output.id)}
                canRemove={job.outputs.length > 1}
              />
            ))}
            <button className="add-output-btn" onClick={() => handleAddOutput(job.id)}>
              + Add Output
            </button>
          </div>
        </div>
      ))}
    </>
  );
}

interface OutputEditorProps {
  output: {
    id: string;
    preset: string;
    scale: string;
    suffix: string;
    outputDir: string;
  };
  index: number;
  jobId: string;
  videoName: string;
  onUpdate: (updates: Partial<typeof output>) => void;
  onRemove: () => void;
  canRemove: boolean;
}

function OutputEditor({ output, index, videoName, onUpdate }: OutputEditorProps) {
  const preset = PRESETS[output.preset as PresetId];
  const scaleLabel = SCALE_OPTIONS[output.scale as ScaleOption]?.label || '1x';

  // Generate output filename
  const baseName = videoName.replace(/\.[^/.]+$/, '');
  const outputName = `${baseName}${output.suffix}${preset?.extension || '.mp4'}`;

  return (
    <div className="queue-output expanded">
      <div className="output-header">
        <input type="checkbox" onClick={(e) => e.stopPropagation()} />
        <div className="output-title">Output {index + 1}</div>
        <span className="expand-icon">▼</span>
      </div>
      <div className="output-details">
        <div className="output-detail-row">
          <span className="output-detail-label">Preset:</span>
          <span>{preset?.name || output.preset}</span>
        </div>
        <div className="output-detail-row">
          <span className="output-detail-label">Scale:</span>
          <span>{scaleLabel}</span>
        </div>
        <div className="output-filename">→ {outputName}</div>
      </div>
      <div className="output-editor">
        <div className="editor-row">
          <div className="editor-label">Preset</div>
          <select
            className="editor-select"
            value={output.preset}
            onChange={(e) => onUpdate({ preset: e.target.value })}
          >
            {Object.values(PRESETS).map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <div className="editor-row">
          <div className="editor-label">Scale</div>
          <div className="scale-options">
            {Object.entries(SCALE_OPTIONS).map(([value, { label }]) => (
              <div
                key={value}
                className={`scale-option ${output.scale === value ? 'active' : ''}`}
                onClick={() => onUpdate({ scale: value })}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
        <div className="editor-row">
          <div className="editor-label">Suffix</div>
          <input
            type="text"
            className="editor-input"
            value={output.suffix}
            onChange={(e) => onUpdate({ suffix: e.target.value })}
          />
        </div>
        <div className="editor-row">
          <div className="editor-label">Location</div>
          <div className="location-row">
            <input
              type="text"
              className="editor-input location-input"
              value={output.outputDir || '~/Desktop'}
              onChange={(e) => onUpdate({ outputDir: e.target.value })}
            />
            <button className="browse-btn">📁</button>
          </div>
        </div>
      </div>
    </div>
  );
}
