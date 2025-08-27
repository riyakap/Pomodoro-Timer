import { Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAudio } from '@/hooks/useAudio';

interface ControlButtonsProps {
  isRunning: boolean;
  isPaused: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

export function ControlButtons({
  isRunning,
  isPaused,
  onStart,
  onPause,
  onReset,
}: ControlButtonsProps) {
  const { playClickSound } = useAudio();

  const handleStartPause = () => {
    playClickSound();
    if (isRunning) {
      onPause();
    } else {
      onStart();
    }
  };

  const handleReset = () => {
    playClickSound();
    onReset();
  };

  const getButtonText = () => {
    if (isRunning) return 'Pause';
    if (isPaused) return 'Resume';
    return 'Start';
  };

  const getButtonIcon = () => {
    if (isRunning) {
      return <Pause size={20} />;
    }
    return <Play size={20} />;
  };

  return (
    <div className="flex justify-center space-x-6 mb-8" data-testid="container-control-buttons">
      <Button 
        onClick={handleStartPause}
        className="pixel-button btn-primary bg-primary text-primary-foreground px-6 py-4 text-sm"
        data-testid="button-start-pause"
      >
        {getButtonIcon()}
        <span className="ml-3">{getButtonText().toUpperCase()}</span>
      </Button>
      
      <Button 
        onClick={handleReset}
        className="pixel-button btn-secondary bg-secondary text-secondary-foreground px-6 py-4 text-sm"
        data-testid="button-reset"
      >
        <RotateCcw size={16} />
        <span className="ml-3">RESET</span>
      </Button>
    </div>
  );
}
