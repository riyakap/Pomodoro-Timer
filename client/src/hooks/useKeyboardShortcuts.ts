import { useEffect } from 'react';

export interface KeyboardShortcuts {
  onSpace: () => void;
  onReset: () => void;
  onSettings: () => void;
  onMute: () => void;
}

export function useKeyboardShortcuts({
  onSpace,
  onReset,
  onSettings,
  onMute,
}: KeyboardShortcuts) {
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Don't trigger shortcuts if user is typing in an input
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (event.code) {
        case 'Space':
          event.preventDefault();
          onSpace();
          break;
        case 'KeyR':
          event.preventDefault();
          onReset();
          break;
        case 'KeyS':
          event.preventDefault();
          onSettings();
          break;
        case 'KeyM':
          event.preventDefault();
          onMute();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [onSpace, onReset, onSettings, onMute]);
}
