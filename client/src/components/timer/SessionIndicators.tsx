import { SessionType } from '@/hooks/usePomodoroTimer';

interface SessionIndicatorsProps {
  sessionCount: number;
  currentSession: SessionType;
}

export function SessionIndicators({ sessionCount, currentSession }: SessionIndicatorsProps) {
  const getCurrentCycleSession = () => sessionCount % 4;
  const currentPosition = getCurrentCycleSession();

  const getIndicatorClass = (index: number) => {
    const baseClass = 'session-indicator';
    
    if (index < currentPosition) {
      return `${baseClass} completed`;
    } else if (index === currentPosition && currentSession === 'focus') {
      return `${baseClass} current`;
    } else {
      return `${baseClass} pending`;
    }
  };

  return (
    <div className="flex justify-center items-center mb-8" data-testid="container-session-indicators">
      <span className="text-sm text-muted-foreground mr-6 pixel-text">SESSIONS:</span>
      <div className="flex">
        {Array(4).fill(0).map((_, index) => (
          <div 
            key={index}
            className={getIndicatorClass(index)}
            data-testid={`indicator-session-${index}`}
          />
        ))}
      </div>
    </div>
  );
}
