import { useEffect, useRef, useCallback } from 'react';

export function useThrottledEffect(
  effect: () => void,
  deps: React.DependencyList,
  delay: number = 1000
) {
  const lastRun = useRef<number>(0);
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

  // Memoize the effect to prevent unnecessary re-runs
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const memoizedEffect = useCallback(effect, deps);

  useEffect(() => {
    const now = Date.now();
    const timeSinceLastRun = now - lastRun.current;

    if (timeSinceLastRun >= delay) {
      // Run immediately if enough time has passed
      memoizedEffect();
      lastRun.current = now;
    } else {
      // Schedule to run after the remaining delay
      const remainingDelay = delay - timeSinceLastRun;
      
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      timeoutRef.current = setTimeout(() => {
        memoizedEffect();
        lastRun.current = Date.now();
      }, remainingDelay);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [memoizedEffect, delay]);
}

