"use client";

import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

/** Time each slide rests before the next, and the slide itself (as the reference). */
const AUTOPLAY_MS = 5000;
const SLIDE_MS = 1000;
/** Share of a slide a drag must cover to move on, when it ends short of halfway. */
const DRAG_THRESHOLD = 0.2;
/** Movement before a press counts as a drag rather than a click or a scroll. */
const DRAG_SLOP_PX = 6;

export type CarouselSlide = {
  key: string;
  /** Names the slide on its progress button ("Show …"). */
  label: string;
  content: ReactNode;
};

type CarouselProps = {
  slides: CarouselSlide[];
  /** Accessible name of the carousel. */
  label: string;
  /**
   * Sets `--per-view`, how many slides fit across (fractions show a sliver of
   * the next one), per breakpoint: e.g. `[--per-view:1.5] md:[--per-view:2.5]`.
   */
  className: string;
  slideClassName?: string;
  /** Classes for the band of slides (borders, background). */
  viewportClassName?: string;
};

type Drag = { pointer: number; startX: number; startY: number; dx: number; active: boolean };

const wrap = (index: number, count: number) => ((index % count) + count) % count;

/**
 * An endless carousel: one slide along every 5s, draggable with mouse or
 * touch, with a progress line whose segments jump to a slide.
 *
 * The slides are rendered three times (copy, originals, copy), and the track
 * sits on the originals; after a move runs past either end it jumps back by
 * one set without a transition, which looks identical. Autoplay waits while the
 * carousel is off screen, hovered, focused, dragged or in a hidden tab, and is
 * off for reduced motion.
 */
export function Carousel({ slides, label, className, slideClassName, viewportClassName }: CarouselProps) {
  const count = slides.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  /** Slide at the left edge, counted from the first original; leaves 0…count-1 only mid-move. */
  const position = useRef(0);
  const drag = useRef<Drag | null>(null);

  const [active, setActive] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const place = (animate: boolean, offsetPx = 0) => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transition = animate && !reducedMotion ? `transform ${SLIDE_MS}ms ease` : "none";
    track.style.transform = translate(count + position.current, offsetPx);
  };

  /** Back onto the originals (invisible: the copies look the same). */
  const settle = () => {
    const wrapped = wrap(position.current, count);
    if (wrapped === position.current) return;
    position.current = wrapped;
    place(false);
    // Commit the jump before any transition that follows starts from it.
    trackRef.current?.getBoundingClientRect();
  };

  const go = (steps: number) => {
    settle();
    position.current += Math.max(-count, Math.min(count, steps));
    place(true);
    setActive(wrap(position.current, count));
    if (reducedMotion) settle();
  };

  const advance = useEffectEvent(() => go(1));

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    const onVisibility = () => setPageHidden(document.hidden);
    update();
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", onVisibility);

    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    if (rootRef.current) observer.observe(rootRef.current);

    return () => {
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", onVisibility);
      observer.disconnect();
    };
  }, []);

  const paused = !onScreen || hovered || focused || dragging || pageHidden || reducedMotion;

  // Re-armed after every move, so a manual move also gets a full rest.
  useEffect(() => {
    if (paused || count < 2) return;
    const timer = window.setTimeout(advance, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [paused, active, count]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || count < 2) return;
    drag.current = { pointer: event.pointerId, startX: event.clientX, startY: event.clientY, dx: 0, active: false };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current || current.pointer !== event.pointerId) return;
    const dx = event.clientX - current.startX;
    const dy = event.clientY - current.startY;

    if (!current.active) {
      if (Math.abs(dx) < DRAG_SLOP_PX && Math.abs(dy) < DRAG_SLOP_PX) return;
      // Mostly vertical: leave it to the page.
      if (Math.abs(dy) > Math.abs(dx)) {
        drag.current = null;
        return;
      }
      current.active = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(true);
      // Pick the track up where it is, even mid-slide: keep its distance from
      // the current slide's resting place (the same in either set).
      const track = trackRef.current;
      if (track) {
        const from = new DOMMatrix(getComputedStyle(track).transform).m41;
        place(false);
        const rest = new DOMMatrix(getComputedStyle(track).transform).m41;
        current.startX -= from - rest;
        settle();
      }
    }

    current.dx = event.clientX - current.startX;
    place(false, current.dx);
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current || current.pointer !== event.pointerId) return;
    drag.current = null;
    if (!current.active) return;
    setDragging(false);

    const slide = trackRef.current?.querySelector("[data-slide]")?.getBoundingClientRect().width ?? 1;
    const travelled = -current.dx / slide;
    let steps = Math.round(travelled);
    if (steps === 0 && Math.abs(travelled) > DRAG_THRESHOLD) steps = Math.sign(travelled);
    go(steps);
  };

  const renderSet = (copy: boolean) =>
    slides.map((slide) => (
      <div
        key={slide.key}
        data-slide
        className={cn("w-[calc(100%/var(--slide-count))] flex-none", slideClassName)}
        {...(copy ? {} : { role: "group", "aria-roledescription": "slide", "aria-label": slide.label })}
      >
        {slide.content}
      </div>
    ));

  const setClassName = "flex w-[calc(var(--slide-count)*100%/var(--per-view))] flex-none";

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      style={{ "--slide-count": count } as CSSProperties}
      className={className}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      // Keyboard focus only: a clicked button keeps focus, which mustn't stop autoplay.
      onFocus={(event) => event.target.matches(":focus-visible") && setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div
        className={cn("cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing", viewportClassName)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div
          ref={trackRef}
          className="flex will-change-transform"
          style={{ transform: translate(count, 0) }}
          onTransitionEnd={(event) => {
            if (event.target === event.currentTarget && event.propertyName === "transform") settle();
          }}
        >
          <div aria-hidden className={setClassName}>
            {renderSet(true)}
          </div>
          <div className={setClassName}>{renderSet(false)}</div>
          <div aria-hidden className={setClassName}>
            {renderSet(true)}
          </div>
        </div>
      </div>

      {count > 1 && (
        <div className="mt-[38px] flex justify-center md:mt-[54px]">
          {slides.map((slide, index) => (
            <button
              key={slide.key}
              type="button"
              aria-label={`Show ${slide.label}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => go(index - wrap(position.current, count))}
              className="group w-5 py-3 md:w-10"
            >
              <span
                className={cn(
                  "block h-0.5 transition-colors duration-300",
                  index === active ? "bg-white" : "bg-[#82828a] group-hover:bg-white/70",
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** Track offset putting slide `index` (counted from the first copy) at the left edge. */
function translate(index: number, offsetPx: number) {
  return `translate3d(calc(${-index} * 100% / var(--per-view) + ${offsetPx.toFixed(1)}px), 0, 0)`;
}
