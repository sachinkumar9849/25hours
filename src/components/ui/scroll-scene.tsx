"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Reveal runs from the target's top at 78% of the viewport to its bottom at 47%. */
const REVEAL_START = 0.78;
const REVEAL_END = 0.47;
/** Parallax layers sit at their resting position when the target's top is at 26%. */
const PARALLAX_ANCHOR = 0.26;
/**
 * `--progress` is 0 when the target's top is at 71% of the viewport. (The
 * reference measures from 75% with an untrimmed text box; 71% reproduces its
 * screenshots with our cap-trimmed box.)
 */
const PROGRESS_START = 0.71;

type ScrollSceneProps = {
  children: ReactNode;
  className?: string;
};

/** Share of an `[data-enter]` element that must be on screen before it enters. */
const ENTER_THRESHOLD = 0.4;

/**
 * Drives the scroll effects of the elements inside it, without re-rendering React.
 *
 * Tracks the `[data-scroll-target]` element and publishes its scroll position
 * as CSS custom properties on itself, once per animation frame:
 *
 * - `--reveal`: 0 → 1 across the reveal range above.
 * - `--scroll-offset`: target top minus the parallax anchor, in px. Layers
 *   multiply it by a speed factor to drift faster or slower than the page.
 * - `--progress`: distance the target's top has travelled past 71% of the
 *   viewport, in target heights (unclamped, so it keeps growing past 1). Lets a
 *   word light up after a fixed share of that travel each.
 *
 * Marks each `[data-enter]` element with `data-entered` once 40% of it is on
 * screen, and clears it after it leaves through the bottom, so its entrance
 * animation replays the next time it scrolls into view.
 *
 * Until JavaScript runs nothing is set, so CSS fallbacks decide the static
 * look; `data-motion-ready` on the scene signals that the effects are live.
 */
export function ScrollScene({ children, className }: ScrollSceneProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = ref.current;
    if (!scene) return;

    const enterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const element = entry.target as HTMLElement;
          if (entry.intersectionRatio >= ENTER_THRESHOLD - 0.001) {
            element.dataset.entered = "";
          } else if (!entry.isIntersecting && entry.boundingClientRect.top > 0) {
            delete element.dataset.entered;
          }
        }
      },
      { threshold: [0, ENTER_THRESHOLD] },
    );
    scene.querySelectorAll("[data-enter]").forEach((element) => enterObserver.observe(element));
    scene.dataset.motionReady = "";

    const target = scene.querySelector<HTMLElement>("[data-scroll-target]");
    if (!target) return () => enterObserver.disconnect();

    let frame = 0;

    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const { top, height } = target.getBoundingClientRect();
      const start = viewport * REVEAL_START;
      const end = viewport * REVEAL_END;
      const reveal = Math.min(1, Math.max(0, (start - top) / (start - end + height)));

      scene.style.setProperty("--reveal", reveal.toFixed(4));
      scene.style.setProperty("--scroll-offset", (top - viewport * PARALLAX_ANCHOR).toFixed(1));
      scene.style.setProperty("--progress", ((viewport * PROGRESS_START - top) / height).toFixed(4));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Only listen to scroll while the scene is near the viewport.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.addEventListener("scroll", schedule, { passive: true });
        } else {
          window.removeEventListener("scroll", schedule);
        }
        schedule();
      },
      { rootMargin: "50% 0px" },
    );

    update();
    observer.observe(scene);
    window.addEventListener("resize", schedule);

    return () => {
      enterObserver.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
