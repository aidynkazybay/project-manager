// libraries
import { useEffect, useState } from 'react';

const debounceDelay = 500;

export function useDebounce<T>(value: T, delay = debounceDelay): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
