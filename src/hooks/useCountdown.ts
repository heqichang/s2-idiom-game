import { useEffect, useRef, useCallback } from 'react';
import { useGameStore } from '../store/useGameStore';

export function useCountdown() {
  const { status, timeLeft, config, setTimeLeft, handleTimeout } = useGameStore();
  const intervalRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (status === 'playerTurn') {
      clearTimer();
      
      intervalRef.current = window.setInterval(() => {
        const currentTime = useGameStore.getState().timeLeft;
        const newTime = currentTime - 0.1;
        
        if (newTime <= 0) {
          clearTimer();
          setTimeLeft(0);
          handleTimeout();
        } else {
          setTimeLeft(parseFloat(newTime.toFixed(1)));
        }
      }, 100);
    } else {
      clearTimer();
    }

    return () => clearTimer();
  }, [status, clearTimer, setTimeLeft, handleTimeout, config.timeLimit]);

  const resetTimer = useCallback(() => {
    setTimeLeft(config.timeLimit);
  }, [config.timeLimit, setTimeLeft]);

  return {
    timeLeft,
    isRunning: status === 'playerTurn',
    resetTimer,
  };
}
