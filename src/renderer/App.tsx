import { useAppStore } from './store';
import { DropZoneScreen } from './screens/DropZoneScreen';
import { WorkspaceScreen } from './screens/WorkspaceScreen';
import { ProcessingScreen } from './screens/ProcessingScreen';

export type Screen = 'dropzone' | 'workspace' | 'processing';

export default function App() {
  const currentScreen = useAppStore((state) => state.currentScreen);

  return (
    <div className="app">
      {currentScreen === 'dropzone' && <DropZoneScreen />}
      {currentScreen === 'workspace' && <WorkspaceScreen />}
      {currentScreen === 'processing' && <ProcessingScreen />}
    </div>
  );
}
