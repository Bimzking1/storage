import { useEffect, useRef } from 'react';

export function usePolling(t: () => void, interval: number) {

  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const lastUpdated = `${hours < 10 ? `0${hours}` : hours}:${minutes < 10 ? `0${minutes}` : minutes}:${seconds < 10 ? `0${seconds}` : seconds}`;

  const ref = useRef(t);
  ref.current = t;

  useEffect(() => {
    ref.current();

    const id = setInterval(() => {
      ref.current();
    }, interval);

    return () => {
      clearInterval(id)
    };
  }, [interval]);
    
  return lastUpdated
}