import { useState, useRef, useCallback } from 'react';

export function useAudio() {
  const [isSoundEnabled, setIsSoundEnabled] = useState(() => {
    const saved = localStorage.getItem('pomodoro-sound-enabled');
    return saved !== 'false'; // Default to true
  });

  const audioContextRef = useRef<AudioContext | null>(null);

  // Save sound preference to localStorage
  const toggleSound = useCallback(() => {
    setIsSoundEnabled(prev => {
      const newValue = !prev;
      localStorage.setItem('pomodoro-sound-enabled', newValue.toString());
      return newValue;
    });
  }, []);

  // Create a simple notification sound using Web Audio API
  const playNotification = useCallback(() => {
    if (!isSoundEnabled) return;

    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      const context = audioContextRef.current;
      const oscillator = context.createOscillator();
      const gainNode = context.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(context.destination);

      // Create a pleasant notification sound
      oscillator.frequency.setValueAtTime(600, context.currentTime);
      oscillator.frequency.setValueAtTime(400, context.currentTime + 0.1);
      oscillator.frequency.setValueAtTime(600, context.currentTime + 0.2);

      gainNode.gain.setValueAtTime(0, context.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.1, context.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.3);

      oscillator.start(context.currentTime);
      oscillator.stop(context.currentTime + 0.3);
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }, [isSoundEnabled]);

  // Create a soft mechanical keyboard click sound for button presses
  const playClickSound = useCallback(() => {
    if (!isSoundEnabled) return;

    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      const context = audioContextRef.current;
      
      // Single oscillator for a gentler sound
      const oscillator = context.createOscillator();
      const gainNode = context.createGain();
      const filter = context.createBiquadFilter();

      // Connect the audio graph
      oscillator.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(context.destination);

      // Soft click frequency - not too high, not too low
      oscillator.frequency.setValueAtTime(1200, context.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(600, context.currentTime + 0.01);

      // Very gentle attack and decay for soft feel
      gainNode.gain.setValueAtTime(0, context.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.02, context.currentTime + 0.003);
      gainNode.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.02);

      // Soft lowpass filter to make it more muffled and gentle
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2000, context.currentTime);
      filter.Q.setValueAtTime(0.5, context.currentTime);

      oscillator.start(context.currentTime);
      oscillator.stop(context.currentTime + 0.025);
    } catch (error) {
      console.warn('Click audio playback failed:', error);
    }
  }, [isSoundEnabled]);

  return {
    isSoundEnabled,
    toggleSound,
    playNotification,
    playClickSound,
  };
}
