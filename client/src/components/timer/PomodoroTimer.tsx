import { useState } from 'react';
import { Clock, Settings, VolumeX, Volume2 } from 'lucide-react';
import { usePomodoroTimer } from '@/hooks/usePomodoroTimer';
import { useAudio } from '@/hooks/useAudio';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { TimerDisplay } from './TimerDisplay';
import { ControlButtons } from './ControlButtons';
import { SessionIndicators } from './SessionIndicators';
import { SettingsPanel } from './SettingsPanel';
import { SessionHistory } from './SessionHistory';
import { KeyboardShortcuts } from './KeyboardShortcuts';
import { Button } from '@/components/ui/button';

export function PomodoroTimer() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { isSoundEnabled, toggleSound, playClickSound } = useAudio();
  
  const {
    state,
    settings,
    startTimer,
    pauseTimer,
    resetTimer,
    updateSettings,
    getSessionInfo,
    getProgress,
    formatTime,
  } = usePomodoroTimer();

  const sessionInfo = getSessionInfo();
  const progress = getProgress();

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onSpace: () => {
      playClickSound();
      if (state.isRunning) {
        pauseTimer();
      } else {
        startTimer();
      }
    },
    onReset: () => {
      playClickSound();
      resetTimer();
    },
    onSettings: () => {
      playClickSound();
      setIsSettingsOpen(prev => !prev);
    },
    onMute: () => {
      playClickSound();
      toggleSound();
    },
  });

  return (
    <>
      {/* Header */}
      <header className="flex justify-between items-center p-6 max-w-4xl mx-auto w-full">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-primary pixel-card flex items-center justify-center">
            <Clock className="text-primary-foreground" size={20} />
          </div>
          <h1 className="text-2xl font-bold text-foreground pixel-text">POMODORO</h1>
        </div>
        
        <div className="flex items-center space-x-3">
          {/* Sound Toggle */}
          <Button
            variant="outline"
            size="icon"
            onClick={() => {
              playClickSound();
              toggleSound();
            }}
            data-testid="button-sound-toggle"
            className="pixel-button btn-secondary p-3 bg-secondary text-secondary-foreground"
          >
            {isSoundEnabled ? (
              <Volume2 size={14} />
            ) : (
              <VolumeX size={14} />
            )}
          </Button>
          
          {/* Settings Toggle */}
          <Button
            variant="outline"
            size="icon"
            onClick={() => {
              playClickSound();
              setIsSettingsOpen(prev => !prev);
            }}
            data-testid="button-settings-toggle"
            className="pixel-button btn-secondary p-3 bg-secondary text-secondary-foreground"
          >
            <Settings size={14} />
          </Button>
        </div>
      </header>

      {/* Main Timer Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pb-12">
        <div className="max-w-md w-full">
          
          {/* Session Type Display */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4 pixel-text uppercase" data-testid="text-session-type">
              {sessionInfo.title.replace(' ', '\n')}
            </h2>
            <p className="text-muted-foreground text-xs pixel-text uppercase" data-testid="text-session-description">
              {sessionInfo.description.toUpperCase()}
            </p>
          </div>

          {/* Timer Display */}
          <TimerDisplay
            time={state.currentTime}
            progress={progress}
            sessionType={state.currentSession}
            formatTime={formatTime}
            sessionCount={state.sessionCount}
          />

          {/* Control Buttons */}
          <ControlButtons
            isRunning={state.isRunning}
            isPaused={state.isPaused}
            onStart={startTimer}
            onPause={pauseTimer}
            onReset={resetTimer}
          />

          {/* Session Indicators */}
          <SessionIndicators
            sessionCount={state.sessionCount}
            currentSession={state.currentSession}
          />

          {/* Settings Dialog */}
          <SettingsPanel
            isOpen={isSettingsOpen}
            onClose={() => setIsSettingsOpen(false)}
            settings={settings}
            onUpdateSettings={updateSettings}
          />

          {/* Keyboard Shortcuts Info */}
          <KeyboardShortcuts />

        </div>
      </main>

      {/* Session History */}
      <SessionHistory
        completedSessions={state.completedSessions}
        totalFocusTime={state.totalFocusTime}
        totalBreakTime={state.totalBreakTime}
        streak={state.streak}
      />
    </>
  );
}
