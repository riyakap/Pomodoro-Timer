import { Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { TimerSettings } from '@/hooks/usePomodoroTimer';
import { useAudio } from '@/hooks/useAudio';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: TimerSettings;
  onUpdateSettings: (settings: Partial<TimerSettings>) => void;
}

export function SettingsPanel({ isOpen, onClose, settings, onUpdateSettings }: SettingsPanelProps) {
  const { playClickSound } = useAudio();

  const updateSetting = (key: keyof TimerSettings, delta: number) => {
    playClickSound();
    const currentValue = settings[key];
    const newValue = Math.max(1, Math.min(60, currentValue + delta));
    onUpdateSettings({ [key]: newValue });
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[400px] pixel-card bg-card" data-testid="dialog-settings">
        <DialogHeader>
          <DialogTitle className="pixel-text text-lg">TIMER SETTINGS</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium pixel-text">FOCUS TIME</label>
            <div className="flex items-center space-x-3">
              <Button
                size="icon"
                onClick={() => updateSetting('focusTime', -1)}
                className="pixel-button btn-secondary w-10 h-10 bg-secondary text-secondary-foreground text-lg"
                data-testid="button-decrease-focus"
              >
                <Minus size={14} />
              </Button>
              <span 
                className="w-12 text-center pixel-text text-xl font-bold" 
                data-testid="text-focus-time"
              >
                {settings.focusTime}
              </span>
              <Button
                size="icon"
                onClick={() => updateSetting('focusTime', 1)}
                className="pixel-button btn-secondary w-10 h-10 bg-secondary text-secondary-foreground text-lg"
                data-testid="button-increase-focus"
              >
                <Plus size={14} />
              </Button>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium pixel-text">SHORT BREAK</label>
            <div className="flex items-center space-x-3">
              <Button
                size="icon"
                onClick={() => updateSetting('shortBreakTime', -1)}
                className="pixel-button btn-primary w-10 h-10 bg-primary text-primary-foreground text-lg"
                data-testid="button-decrease-short-break"
              >
                <Minus size={14} />
              </Button>
              <span 
                className="w-12 text-center pixel-text text-xl font-bold" 
                data-testid="text-short-break-time"
              >
                {settings.shortBreakTime}
              </span>
              <Button
                size="icon"
                onClick={() => updateSetting('shortBreakTime', 1)}
                className="pixel-button btn-primary w-10 h-10 bg-primary text-primary-foreground text-lg"
                data-testid="button-increase-short-break"
              >
                <Plus size={14} />
              </Button>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium pixel-text">LONG BREAK</label>
            <div className="flex items-center space-x-3">
              <Button
                size="icon"
                onClick={() => updateSetting('longBreakTime', -1)}
                className="pixel-button btn-primary w-10 h-10 bg-primary text-primary-foreground text-lg"
                data-testid="button-decrease-long-break"
              >
                <Minus size={14} />
              </Button>
              <span 
                className="w-12 text-center pixel-text text-xl font-bold" 
                data-testid="text-long-break-time"
              >
                {settings.longBreakTime}
              </span>
              <Button
                size="icon"
                onClick={() => updateSetting('longBreakTime', 1)}
                className="pixel-button btn-primary w-10 h-10 bg-primary text-primary-foreground text-lg"
                data-testid="button-increase-long-break"
              >
                <Plus size={14} />
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
