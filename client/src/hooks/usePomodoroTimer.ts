import { useState, useEffect, useRef, useCallback } from 'react';
import { useAudio } from './useAudio';

export type SessionType = 'focus' | 'shortBreak' | 'longBreak';

export interface TimerSettings {
  focusTime: number; // in minutes
  shortBreakTime: number; // in minutes
  longBreakTime: number; // in minutes
}

export interface PomodoroState {
  currentSession: SessionType;
  sessionCount: number;
  currentTime: number; // in seconds
  isRunning: boolean;
  isPaused: boolean;
  completedSessions: number;
  totalFocusTime: number; // in minutes
  totalBreakTime: number; // in minutes
  streak: number;
}

const DEFAULT_SETTINGS: TimerSettings = {
  focusTime: 25,
  shortBreakTime: 5,
  longBreakTime: 15,
};

const STORAGE_KEYS = {
  SETTINGS: 'pomodoro-settings',
  STATE: 'pomodoro-state',
  HISTORY: 'pomodoro-history',
};

export function usePomodoroTimer() {
  const { playNotification } = useAudio();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Load settings from localStorage
  const [settings, setSettings] = useState<TimerSettings>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  // Load state from localStorage or initialize
  const [state, setState] = useState<PomodoroState>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.STATE);
    if (saved) {
      const parsedState = JSON.parse(saved);
      // Don't restore running state - always start paused
      return { ...parsedState, isRunning: false, isPaused: false };
    }
    return {
      currentSession: 'focus',
      sessionCount: 0,
      currentTime: DEFAULT_SETTINGS.focusTime * 60,
      isRunning: false,
      isPaused: false,
      completedSessions: 0,
      totalFocusTime: 0,
      totalBreakTime: 0,
      streak: parseInt(localStorage.getItem('pomodoro-streak') || '0', 10),
    };
  });

  // Save settings to localStorage when changed
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }, [settings]);

  // Save state to localStorage when changed
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.STATE, JSON.stringify(state));
  }, [state]);

  // Timer logic
  useEffect(() => {
    if (state.isRunning && state.currentTime > 0) {
      intervalRef.current = setInterval(() => {
        setState(prev => ({
          ...prev,
          currentTime: prev.currentTime - 1,
        }));
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      // Handle session completion
      if (state.isRunning && state.currentTime === 0) {
        handleSessionComplete();
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [state.isRunning, state.currentTime]);

  const handleSessionComplete = useCallback(() => {
    playNotification();
    
    setState(prev => {
      const newState = { ...prev, isRunning: false, isPaused: false };
      
      if (prev.currentSession === 'focus') {
        const newSessionCount = prev.sessionCount + 1;
        const newCompletedSessions = prev.completedSessions + 1;
        const newTotalFocusTime = prev.totalFocusTime + settings.focusTime;
        
        // Determine next session
        let nextSession: SessionType;
        let nextTime: number;
        
        if (newSessionCount % 4 === 0) {
          // Long break after 4 pomodoros
          nextSession = 'longBreak';
          nextTime = settings.longBreakTime * 60;
        } else {
          // Short break
          nextSession = 'shortBreak';
          nextTime = settings.shortBreakTime * 60;
        }
        
        return {
          ...newState,
          sessionCount: newSessionCount,
          completedSessions: newCompletedSessions,
          totalFocusTime: newTotalFocusTime,
          currentSession: nextSession,
          currentTime: nextTime,
        };
      } else {
        // Break session completed
        const breakTime = prev.currentSession === 'shortBreak' ? settings.shortBreakTime : settings.longBreakTime;
        const newTotalBreakTime = prev.totalBreakTime + breakTime;
        
        return {
          ...newState,
          totalBreakTime: newTotalBreakTime,
          currentSession: 'focus',
          currentTime: settings.focusTime * 60,
        };
      }
    });
  }, [playNotification, settings]);

  const startTimer = useCallback(() => {
    setState(prev => ({
      ...prev,
      isRunning: true,
      isPaused: false,
    }));
  }, []);

  const pauseTimer = useCallback(() => {
    setState(prev => ({
      ...prev,
      isRunning: false,
      isPaused: true,
    }));
  }, []);

  const resetTimer = useCallback(() => {
    setState(prev => {
      let resetTime: number;
      switch (prev.currentSession) {
        case 'focus':
          resetTime = settings.focusTime * 60;
          break;
        case 'shortBreak':
          resetTime = settings.shortBreakTime * 60;
          break;
        case 'longBreak':
          resetTime = settings.longBreakTime * 60;
          break;
      }
      
      return {
        ...prev,
        currentTime: resetTime,
        isRunning: false,
        isPaused: false,
      };
    });
  }, [settings]);

  const skipSession = useCallback(() => {
    setState(prev => ({ ...prev, currentTime: 0 }));
  }, []);

  const updateSettings = useCallback((newSettings: Partial<TimerSettings>) => {
    setSettings(prev => {
      const updated = { ...prev, ...newSettings };
      
      // Update current time if timer is not running and matches the setting being changed
      setState(prevState => {
        if (!prevState.isRunning && !prevState.isPaused) {
          let newTime = prevState.currentTime;
          
          if (prevState.currentSession === 'focus' && newSettings.focusTime) {
            newTime = newSettings.focusTime * 60;
          } else if (prevState.currentSession === 'shortBreak' && newSettings.shortBreakTime) {
            newTime = newSettings.shortBreakTime * 60;
          } else if (prevState.currentSession === 'longBreak' && newSettings.longBreakTime) {
            newTime = newSettings.longBreakTime * 60;
          }
          
          return { ...prevState, currentTime: newTime };
        }
        return prevState;
      });
      
      return updated;
    });
  }, []);

  const getSessionInfo = useCallback(() => {
    switch (state.currentSession) {
      case 'focus':
        return {
          title: 'Focus Time',
          description: 'Stay focused and get things done',
          color: 'primary',
        };
      case 'shortBreak':
        return {
          title: 'Short Break',
          description: 'Take a quick breather',
          color: 'secondary',
        };
      case 'longBreak':
        return {
          title: 'Long Break',
          description: 'Time for a longer rest',
          color: 'secondary',
        };
      default:
        return {
          title: 'Focus Time',
          description: 'Stay focused and get things done',
          color: 'primary',
        };
    }
  }, [state.currentSession]);

  const getProgress = useCallback(() => {
    let totalTime: number;
    switch (state.currentSession) {
      case 'focus':
        totalTime = settings.focusTime * 60;
        break;
      case 'shortBreak':
        totalTime = settings.shortBreakTime * 60;
        break;
      case 'longBreak':
        totalTime = settings.longBreakTime * 60;
        break;
    }
    return ((totalTime - state.currentTime) / totalTime) * 100;
  }, [state.currentSession, state.currentTime, settings]);

  const formatTime = useCallback((seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  }, []);

  return {
    state,
    settings,
    startTimer,
    pauseTimer,
    resetTimer,
    skipSession,
    updateSettings,
    getSessionInfo,
    getProgress,
    formatTime,
  };
}
