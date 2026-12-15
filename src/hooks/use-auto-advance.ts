"use client";

import { useEffect, useRef, useState } from "react";

type AutoAdvanceOptions = {
  /** Time each item stays current, in ms. */
  interval: number;
  /** Extra wait before the first advance, in ms. Use it to stagger several instances. */
  offset?: number;
};

type AutoAdvanceState = {
  current: number;
  /** The item shown before `current`; `null` until the first advance. */
  previous: number | null;
};

/**
 * Steps an index through `count` items on a timer. It only runs while the
 * referenced element is on screen, the tab is visible and the user has not
 * asked for reduced motion, so nothing animates out of sight.
 */
export function useAutoAdvance<T extends Element>(
  count: number,
  { interval, offset = 0 }: AutoAdvanceOptions,
) {
  const ref = useRef<T>(null);
  const [state, setState] = useState<AutoAdvanceState>({ current: 0, previous: null });

  useEffect(() => {
    const element = ref.current;
    if (!element || count < 2) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let isFirstAdvance = true;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const advance = () => {
      setState(({ current }) => ({ current: (current + 1) % count, previous: current }));
      timer = setTimeout(advance, interval);
    };

    const sync = () => {
      const shouldRun = inView && !document.hidden && !reducedMotion.matches;

      if (shouldRun && timer === undefined) {
        timer = setTimeout(advance, isFirstAdvance ? interval + offset : interval);
        isFirstAdvance = false;
      } else if (!shouldRun && timer !== undefined) {
        clearTimeout(timer);
        timer = undefined;
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });

    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    reducedMotion.addEventListener("change", sync);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reducedMotion.removeEventListener("change", sync);
      clearTimeout(timer);
    };
  }, [count, interval, offset]);

  return { ref, ...state };
}
