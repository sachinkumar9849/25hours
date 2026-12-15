"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
 * Motion model, after the reference: every column drifts at a base speed in
 * its own direction; scrolling the page adds a boost that decays each frame,
 * and the last scroll direction (down / up) sets whether the columns run
 * forwards or in reverse.
 *
 * Speeds are per 60fps frame. Desktop speeds are shares of a reference track
 * (four 9:19 cards and their gaps in a column this wide), so the drift feels
 * the same at any width; mobile speeds are px.
 */
const FRAME_MS = 1000 / 60;
const BASE_SHARE = 0.0005;
const MOBILE_BASE_PX = 1.75;
const MOBILE_BOOST_PX = 2;
const BOOST_PER_PX = 0.001;
const BOOST_LIMIT = 4;
const BOOST_DECAY = 0.92;
/** Longest gap between frames to catch up on (e.g. after a stalled frame). */
const MAX_FRAMES = 4;

type Track = {
  element: HTMLElement;
  /** 1 moves content down the screen, -1 up. */
  direction: 1 | -1;
  mobile: boolean;
  /** Starting point within the loop, 0–1. */
  phase: number;
  /** How many copies of its items the track holds. */
  copies: number;
  /** Length of one loop (one copy of the items), px. */
  loop: number;
  /** Reference track height for desktop speeds, px. */
  scale: number;
  /** Current translation, in (-loop, 0], px. */
  offset: number;
};

type ReelMotionProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Animates the `[data-reel-track]` columns inside it: endless vertical drift,
 * sped up and reversed by page scrolling.
 *
 * Each track holds `data-copies` copies of its items, each item followed by one
 * gap, so moving it by one copy lands on an identical frame. A track also reads
 * `data-direction` (up / down), `data-layout` (desktop / mobile) and
 * `data-phase`, and should render already translated by its phase so nothing
 * jumps when this takes over. Only tracks being laid out move; nothing runs
 * while the reel is off screen, and it holds still for reduced motion.
 */
export function ReelMotion({ children, className }: ReelMotionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const tracks: Track[] = [...root.querySelectorAll<HTMLElement>("[data-reel-track]")].map(
      (element) => ({
        element,
        direction: element.dataset.direction === "down" ? 1 : -1,
        mobile: element.dataset.layout === "mobile",
        phase: Number(element.dataset.phase) || 0,
        copies: Number(element.dataset.copies) || 2,
        loop: 0,
        scale: 0,
        offset: 0,
      }),
    );

    const place = (track: Track) => {
      track.element.style.transform = `translate3d(0, ${track.offset.toFixed(2)}px, 0)`;
    };

    const measure = () => {
      for (const track of tracks) {
        const previousLoop = track.loop;
        const items = track.element.children;
        const first = items[0];
        const repeat = items[items.length / track.copies];
        // The exact distance between copies (scrollHeight rounds to whole px).
        // Zero while its grid is hidden at this breakpoint.
        track.loop = repeat ? repeat.getBoundingClientRect().top - first.getBoundingClientRect().top : 0;
        if (!track.loop) continue;

        const gap = parseFloat(getComputedStyle(first).marginBottom) || 0;
        track.scale = 4 * (track.element.clientWidth * (19 / 9) + gap);

        // Keep each column at the same point in its loop across resizes.
        track.offset = previousLoop
          ? (track.offset / previousLoop) * track.loop
          : -track.phase * track.loop;
        place(track);
      }
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(root);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => resizeObserver.disconnect();
    }

    let boost = 0;
    let scrollDirection = 1;
    let lastScroll = window.scrollY;
    let lastTime = 0;
    let frame = 0;
    let running = false;

    const tick = (time: number) => {
      const frames = lastTime ? Math.min((time - lastTime) / FRAME_MS, MAX_FRAMES) : 1;
      lastTime = time;

      for (const track of tracks) {
        if (!track.loop) continue;
        const speed = track.mobile
          ? MOBILE_BASE_PX * scrollDirection + MOBILE_BOOST_PX * boost
          : (BASE_SHARE * scrollDirection + boost / 100) * track.scale;
        let offset = (track.offset + speed * track.direction * frames) % track.loop;
        if (offset > 0) offset -= track.loop;
        track.offset = offset;
        place(track);
      }

      boost *= BOOST_DECAY ** frames;
      frame = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const scroll = window.scrollY;
      const delta = scroll - lastScroll;
      lastScroll = scroll;
      if (delta === 0) return;
      scrollDirection = delta > 0 ? 1 : -1;
      // Only while animating: boost decays per frame, so it must not pile up off screen.
      if (running) {
        boost = Math.max(-BOOST_LIMIT, Math.min(BOOST_LIMIT, boost + delta * BOOST_PER_PX));
      }
    };

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        boost = 0;
        lastTime = 0;
        frame = requestAnimationFrame(tick);
      } else if (!entry.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(frame);
      }
    });
    visibilityObserver.observe(root);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
