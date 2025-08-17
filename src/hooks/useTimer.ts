import { useEffect, useRef } from 'react';
import { useTodo } from '../contexts/TodoContext';
import { playNotificationSound } from '../utils/audio';

export function useTimer() {
  const { state, dispatch } = useTodo();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (state.timerStatus === 'running' && state.timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        dispatch({
          type: 'UPDATE_TIMER',
          payload: {
            status: 'running',
            timeRemaining: Math.max(0, state.timeRemaining - 1),
          },
        });
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    // Timer completed
    if (state.timeRemaining === 0 && state.timerStatus === 'running' && state.currentSession) {
      if (state.settings.soundEnabled) {
        playNotificationSound();
      }

      if (state.currentSession.type === 'work') {
        // Work session completed
        dispatch({ type: 'COMPLETE_SESSION', payload: state.currentSession });

        if (state.settings.autoStartBreak) {
          // Start break timer
          const breakSession = {
            ...state.currentSession,
            id: `break-${Date.now()}`,
            type: 'break' as const,
            duration: state.settings.breakDuration,
            startTime: new Date(),
          };

          dispatch({
            type: 'UPDATE_TIMER',
            payload: {
              status: 'break',
              timeRemaining: state.settings.breakDuration * 60,
            },
          });
        } else {
          dispatch({ type: 'RESET_TIMER' });
        }
      } else {
        // Break completed
        dispatch({ type: 'RESET_TIMER' });
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [state.timerStatus, state.timeRemaining, state.currentSession, state.settings, dispatch]);

  return {
    formatTime: (seconds: number) => {
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = seconds % 60;
      return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    },
  };
}