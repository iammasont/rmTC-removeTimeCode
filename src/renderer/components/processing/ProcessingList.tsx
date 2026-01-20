import { useAppStore } from '../../store';
import { PRESETS, SCALE_OPTIONS, type PresetId, type ScaleOption } from '../../../shared/constants/presets';

export function ProcessingList() {
  const { exportQueue, processingProgress } = useAppStore();

  return (
    <>
      {exportQueue.map((job, jobIndex) => {
        // Determine job status based on output progress
        const outputStatuses = job.outputs.map((output) => {
          const progress = processingProgress[output.id] || 0;
          if (progress >= 100) return 'complete';
          if (progress > 0) return 'processing';
          return 'pending';
        });

        const allComplete = outputStatuses.every((s) => s === 'complete');
        const hasProcessing = outputStatuses.some((s) => s === 'processing');

        let jobIcon = '◯';
        if (allComplete) jobIcon = '✓';
        else if (hasProcessing) jobIcon = '⏳';

        return (
          <div key={job.id} className="processing-file">
            <div className="processing-file-header">
              <span className="processing-status-icon">{jobIcon}</span>
              <div className="processing-file-name">
                {job.videoName}
                {!allComplete && !hasProcessing && ' (waiting)'}
              </div>
            </div>

            {job.outputs.map((output, outputIndex) => {
              const progress = processingProgress[output.id] || 0;
              const status = outputStatuses[outputIndex];
              const preset = PRESETS[output.preset as PresetId];
              const scaleLabel = SCALE_OPTIONS[output.scale as ScaleOption]?.label || '1x';

              return (
                <div key={output.id} className="processing-output">
                  <div className="processing-output-header">
                    <span className="processing-status-icon">
                      {status === 'complete' ? '✓' : status === 'processing' ? '▶' : '◯'}
                    </span>
                    <div className="processing-output-name">
                      Output {outputIndex + 1} ({preset?.name || output.preset}, {scaleLabel})
                    </div>
                  </div>

                  {status === 'complete' && (
                    <div className="output-complete-info">
                      <span>-- MB</span>
                      <span>--s</span>
                    </div>
                  )}

                  {status === 'processing' && (
                    <div className="progress-container">
                      <div className="progress-bar-processing">
                        <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
                      </div>
                      <div className="progress-info">
                        <span>{progress}%</span>
                        <span>-- fps • --s remaining</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        );
      })}
    </>
  );
}
