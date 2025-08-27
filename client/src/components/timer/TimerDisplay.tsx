import { SessionType } from '@/hooks/usePomodoroTimer';

interface TimerDisplayProps {
  time: number;
  progress: number;
  sessionType: SessionType;
  formatTime: (seconds: number) => string;
  sessionCount: number;
}

export function TimerDisplay({ 
  time, 
  progress, 
  sessionType, 
  formatTime, 
  sessionCount 
}: TimerDisplayProps) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  
  const getStrokeColor = () => {
    switch (sessionType) {
      case 'focus':
        return '#95cc85';
      case 'shortBreak':
      case 'longBreak':
        return '#ff7dc5';
      default:
        return '#95cc85';
    }
  };

  const getCurrentSessionText = () => {
    if (sessionType === 'focus') {
      return `Session ${Math.floor(sessionCount % 4) + 1} of 4`;
    }
    return sessionType === 'shortBreak' ? 'Short Break' : 'Long Break';
  };

  return (
    <div className="relative w-80 h-80 mx-auto mb-8" data-testid="container-timer-display">
      {/* Circular Progress Background */}
      <svg className="w-full h-full p-4" viewBox="0 0 120 120" style={{ imageRendering: 'pixelated' }}>
        {/* Background Circle */}
        <circle 
          cx="60" 
          cy="60" 
          r={radius} 
          fill="none" 
          stroke="#95cc85" 
          strokeWidth="8"
        />
        {/* Progress Circle */}
        <circle 
          cx="60" 
          cy="60" 
          r={radius} 
          fill="none" 
          stroke="#95cc85" 
          strokeWidth="8" 
          strokeLinecap="square"
          className="timer-circle"
          style={{ 
            strokeDasharray: circumference, 
            strokeDashoffset: strokeDashoffset,
            imageRendering: 'pixelated'
          }}
          data-testid="progress-circle"
        />
      </svg>
      
      {/* Timer Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div 
          className="text-4xl font-bold pixel-text" 
          data-testid="text-time-display"
          style={{ lineHeight: '1.2', color: '#122e0a' }}
        >
          {formatTime(time)}
        </div>
        <div 
          className="text-xs text-muted-foreground mt-4 pixel-text uppercase" 
          data-testid="text-session-progress"
        >
          {getCurrentSessionText().toUpperCase()}
        </div>
      </div>
    </div>
  );
}
