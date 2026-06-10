// (payload) => void, is the custom callback function that runs when the signal is emitted
type Listener<T> = (id:string, payload: T, options?: any) => void;

export function useEmitter<T>() {
  const listeners = new Set<Listener<T>>();

  return {
    emit(id:string, payload: T, options?: any) {
      for (const fn of listeners) fn(id, payload, options ?? {})
    },
    subscribe(fn: Listener<T>) {
      listeners.add(fn)
      return () => listeners.delete(fn)
    }
  };
};