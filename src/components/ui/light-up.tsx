"use client";

import { useEffect, useRef, type ReactNode } from "react";

type LightUpProps = {
  children: ReactNode;
  className?: string;
  /** Share of the viewport height, from the top, that an element's top must pass. */
  start?: number;
};

/**
 * Marks each `[data-light]` element inside it with `data-lit` while its top is
 * above `start` of the viewport, and clears it when it drops back below. At
 * the very end of the page, where an element may never get that high, anything
 * on screen is lit. `data-light-ready` on the wrapper signals that it's live,
 * so CSS can dim unlit elements only then; without JavaScript all show.
 */
export function LightUp({ children, className, start = 0.75 }: LightUpProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const elements = [...root.querySelectorAll<HTMLElement>("[data-light]")];
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const atEnd = window.scrollY + viewport >= document.documentElement.scrollHeight - 2;
      for (const element of elements) {
        const top = element.getBoundingClientRect().top;
        element.toggleAttribute("data-lit", top < viewport * start || (atEnd && top < viewport));
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    root.dataset.lightReady = "";
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      delete root.dataset.lightReady;
    };
  }, [start]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
