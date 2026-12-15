import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/*
 * Fixed page background that content scrolls over: a line grid on the left
 * half and concentric rings on the right half, split by a vertical hairline.
 *
 * Ring geometry is expressed in a 955×885 frame (the right half of a
 * 1910px-wide reference screen) and scales with the viewport. The ring centre
 * sits in the middle of the right half (74.76% across) at mid-viewport height,
 * and the grid is aligned to it, as in the reference design.
 *
 * Lines use `--color-line`; override it through `className` to re-tint the
 * backdrop, e.g. inside a coloured section (which must clip it, see
 * <ServicesSection>).
 */
const RING_FRAME = { width: 955, height: 885 };
const RING_CENTER = { x: 473, y: 408 };
const MEASURED_RADII = [63, 122, 178, 235, 298, 364, 431, 502, 572, 643];
const OUTER_RING_STEP = 71;
const OUTER_RING_COUNT = 16;

const RING_RADII = [
  ...MEASURED_RADII,
  ...Array.from(
    { length: OUTER_RING_COUNT },
    (_, i) => MEASURED_RADII[MEASURED_RADII.length - 1] + OUTER_RING_STEP * (i + 1),
  ),
];

/*
 * Grid alignment (md and up, grid fills the left half): one vertical line runs
 * through the ring centre (149.52% of the half's width), and horizontal lines
 * sit 0.45 of a cell above the vertical centre.
 */
const gridAlignment = {
  "--grid-x": "calc(149.52% + 1.4952 * var(--grid-size))",
  "--grid-y": "calc(50% + 0.05 * var(--grid-size))",
} as CSSProperties;

export function PageBackdrop({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none fixed inset-0 -z-10", className)}>
      <div
        style={gridAlignment}
        className="bg-grid absolute inset-0 bg-center md:right-1/2 md:border-r md:border-line md:bg-position-[var(--grid-x)_var(--grid-y)]"
      />

      <div className="absolute inset-y-0 right-0 left-1/2 hidden overflow-hidden md:block">
        <svg
          viewBox={`0 0 ${RING_FRAME.width} ${RING_FRAME.height}`}
          fill="none"
          style={{ translate: `0 -${(RING_CENTER.y / RING_FRAME.height) * 100}%` }}
          className="absolute inset-x-0 top-1/2 h-auto w-full overflow-visible text-line"
        >
          {RING_RADII.map((radius) => (
            <circle
              key={radius}
              cx={RING_CENTER.x}
              cy={RING_CENTER.y}
              r={radius}
              stroke="currentColor"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
