interface SessionHistoryProps {
  completedSessions: number;
  totalFocusTime: number;
  totalBreakTime: number;
  streak: number;
}

export function SessionHistory({ 
  completedSessions, 
  totalFocusTime, 
  totalBreakTime, 
  streak 
}: SessionHistoryProps) {
  return (
    <footer className="bg-card border-t-4 border-black p-6" data-testid="container-session-history">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold pixel-text">TODAY'S PROGRESS</h3>
          <span 
            className="text-3xl font-bold text-primary pixel-text" 
            data-testid="text-completed-sessions"
          >
            {completedSessions}
          </span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-background p-4 pixel-card">
            <div 
              className="text-2xl font-bold text-secondary pixel-text mb-2" 
              data-testid="text-total-focus-time"
            >
              {totalFocusTime}
            </div>
            <div className="text-xs text-muted-foreground pixel-text">MINUTES FOCUSED</div>
          </div>
          
          <div className="bg-background p-4 pixel-card">
            <div 
              className="text-2xl font-bold text-primary pixel-text mb-2" 
              data-testid="text-total-break-time"
            >
              {totalBreakTime}
            </div>
            <div className="text-xs text-muted-foreground pixel-text">MINUTES BREAK</div>
          </div>
          
          <div className="bg-background p-4 pixel-card">
            <div 
              className="text-2xl font-bold text-accent pixel-text mb-2" 
              data-testid="text-streak"
            >
              {streak}
            </div>
            <div className="text-xs text-muted-foreground pixel-text">DAY STREAK</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
