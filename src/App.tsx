/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { BootScreen } from './components/BootScreen';
import { Desktop } from './components/Desktop';
import { soundEngine } from './utils/sound';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      if (next) {
        soundEngine.playClick();
      }
      return next;
    });
  }, []);

  const handleEnterDesktop = useCallback(() => {
    setHasEntered(true);
    if (soundEnabled) {
      soundEngine.playStartup();
    }
  }, [soundEnabled]);

  const handleLogOff = useCallback(() => {
    soundEngine.playClose();
    setHasEntered(false);
  }, []);

  return (
    <div className="h-screen w-screen overflow-hidden">
      {hasEntered ? (
        <Desktop
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onLogOff={handleLogOff}
        />
      ) : (
        <BootScreen
          onEnter={handleEnterDesktop}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />
      )}
    </div>
  );
}
