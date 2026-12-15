"use client";

import { useEffect, useRef, useState } from "react";

/** How far down the page, in viewport heights, before the button appears. */
const SHOW_AFTER = 0.8;
/** Gap kept between the button and the floor element when it has to rise. */
const CLEARANCE = 16;

/**
 * Floating "back to top" button, bottom right. It appears once the page has
 * scrolled most of a screen and scrolls smoothly back up (instantly under
 * reduced motion). Where it would cover an element marked
 * `data-back-to-top-avoid` (the footer's social links), it rises to stay
 * above the `data-back-to-top-floor` element (the footer's bottom row).
 */
export function BackToTop() {
  const ref = useRef<HTMLButtonElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const button = ref.current;
    if (!button) return;
    let frame = 0;
    let lift = 0;

    const update = () => {
      frame = 0;
      setShown(window.scrollY > window.innerHeight * SHOW_AFTER);

      // Offsets ignore the show/hide scale, so the resting box is stable.
      const left = button.offsetLeft;
      const right = left + button.offsetWidth;
      const restBottom = button.offsetTop + button.offsetHeight + lift;
      const avoid = document.querySelector("[data-back-to-top-avoid]")?.getBoundingClientRect();
      const floor = document.querySelector("[data-back-to-top-floor]")?.getBoundingClientRect();
      const covers = avoid && left < avoid.right && right > avoid.left;
      const next = covers && floor ? Math.max(0, restBottom - (floor.top - CLEARANCE)) : 0;
      if (next !== lift) {
        lift = next;
        button.style.setProperty("--lift", `${lift}px`);
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
    // Keyboard users carry on from the top of the page, not from a hidden button.
    document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      inert={!shown}
      data-shown={shown || undefined}
      className="group fixed right-5 bottom-[calc(1.25rem+var(--lift,0px))] z-30 flex size-12 scale-90 items-center justify-center rounded-full bg-brand text-white opacity-0 shadow-[0_8px_24px_rgb(0_0_0/0.35)] ring-1 ring-white/40 transition-[opacity,scale,background-color,color] duration-300 hover:bg-white hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none data-shown:scale-100 data-shown:opacity-100 md:right-8 md:bottom-[calc(2rem+var(--lift,0px))]"
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
