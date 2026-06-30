"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** SSR-safe "have we hydrated yet" flag — used to gate client-only UI. */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

export function useDebouncedValue<T>(value: T, delay = 250): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

/**
 * Simulates an async server mutation (the prototype has no backend). Resolves
 * after a short, realistic delay so success toasts and spinners feel genuine.
 */
export function useSimulatedAction<TArgs extends unknown[]>(
  action: (...args: TArgs) => void,
  delay = 900,
) {
  const [pending, setPending] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const run = useCallback(
    (...args: TArgs) =>
      new Promise<void>((resolve) => {
        setPending(true);
        timer.current = setTimeout(() => {
          action(...args);
          setPending(false);
          resolve();
        }, delay);
      }),
    [action, delay],
  );

  return { pending, run };
}
