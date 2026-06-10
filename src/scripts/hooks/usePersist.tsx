import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";

export type PersistReturn<T> = [
    T,
    Dispatch<SetStateAction<unknown|any>>,
    boolean
];

export function usePersist<T>(key: string, initialValue: T):PersistReturn<T> {
  const [value, setValue] = useState<T>(initialValue);
  const isInitialLoad = useRef(true);

  // Load from localStorage ONCE
  useEffect(() => {
    const raw = localStorage.getItem(key);

    if (raw !== null) {
      try {
        setValue(JSON.parse(raw))
      } catch {
        // corrupted JSON → ignore and use initialValue
      }
    };

    isInitialLoad.current = false;
  }, [key]);

  // Persist on change (but NOT during initial load)
  useEffect(() => {
    if (!isInitialLoad.current) {
      localStorage.setItem(key, JSON.stringify(value))
    };
  }, [key, value]);

  return [value, setValue, isInitialLoad.current] as PersistReturn<T>;
};

export default usePersist;