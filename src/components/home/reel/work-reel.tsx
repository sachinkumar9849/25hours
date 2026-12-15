import Image from "next/image";
import { WORK, type WorkItem } from "@/content/work";
import { ReelMotion } from "./reel-motion";

type Column = {
  items: WorkItem[];
  /** Starting point within the loop (0–1), so neighbouring columns don't line up. */
  phase: number;
};

const DESKTOP_COLUMNS: Column[] = [
  { items: [WORK.packaging, WORK.seoAso], phase: 0 },
  { items: [WORK.applicationDevelopment, WORK.animation2d], phase: 0.38 },
  { items: [WORK.brandIdentity, WORK.webDevelopment], phase: 0.72 },
  { items: [WORK.animation2d, WORK.packaging], phase: 0.2 },
  { items: [WORK.seoAso, WORK.applicationDevelopment], phase: 0.55 },
];

const MOBILE_COLUMNS: Column[] = [
  { items: [WORK.packaging, WORK.applicationDevelopment, WORK.webDevelopment], phase: 0 },
  { items: [WORK.animation2d, WORK.seoAso, WORK.brandIdentity], phase: 0.5 },
];

/** Every piece the reel shows, once, for screen readers: the moving columns repeat them. */
const PIECES = [...new Set(DESKTOP_COLUMNS.flatMap((column) => column.items))];

type ReelGridProps = {
  columns: Column[];
  layout: "desktop" | "mobile";
  /**
   * How many times each column repeats its items. A track must cover one loop
   * plus the column's height, so it scrolls without running out: enough for
   * the tallest screens of its layout (e.g. 820×1180 tablets for desktop).
   */
  copies: number;
  className: string;
  cardClassName: string;
};

function ReelGrid({ columns, layout, copies, className, cardClassName }: ReelGridProps) {
  return (
    <div aria-hidden className={`grid gap-(--reel-gap) overflow-hidden ${className}`}>
      {columns.map((column, columnIndex) => (
        <div key={columnIndex} className="h-full overflow-hidden">
          {/*
           * The items repeated, each followed by one gap, so moving the track
           * by one copy lands on an identical frame and it can loop seamlessly.
           * (A flex column, so the last gap doesn't collapse out of its height.)
           * Starts at its phase; the motion script takes over from there.
           */}
          <div
            data-reel-track
            data-layout={layout}
            data-direction={columnIndex % 2 === 0 ? "up" : "down"}
            data-phase={column.phase}
            data-copies={copies}
            style={{ transform: `translate3d(0, ${(-100 / copies) * column.phase}%, 0)` }}
            className="flex flex-col will-change-transform"
          >
            {Array.from({ length: copies }, () => column.items).flat().map((item, itemIndex) => (
              <div
                key={itemIndex}
                className={`relative mb-(--reel-gap) overflow-hidden after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)] ${cardClassName}`}
              >
                {/* Copies after the first reuse its already loaded files: no placeholder. */}
                <Image
                  src={item.image}
                  alt=""
                  sizes="(min-width: 768px) 20vw, 50vw"
                  placeholder={itemIndex < column.items.length ? "blur" : "empty"}
                  draggable={false}
                  className="block h-auto w-full"
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Columns of work drifting endlessly, alternately up and down; scrolling the
 * page speeds them up, and scrolling back reverses them. Five columns from
 * tablet up, two on phones.
 */
export function WorkReel() {
  return (
    <section aria-label="Selected work" className="relative px-5 md:px-[50px]">
      <ul className="sr-only">
        {PIECES.map((piece) => (
          <li key={piece.label}>
            {piece.label}: {piece.alt}
          </li>
        ))}
      </ul>

      <ReelMotion>
        <ReelGrid
          columns={DESKTOP_COLUMNS}
          layout="desktop"
          copies={5}
          className="hidden h-[80vh] grid-cols-5 [--reel-gap:clamp(20px,2.6vw,50px)] md:grid"
          cardClassName="rounded-2xl"
        />
        <ReelGrid
          columns={MOBILE_COLUMNS}
          layout="mobile"
          copies={3}
          className="h-[75vh] grid-cols-2 [--reel-gap:16px] md:hidden"
          cardClassName="rounded-[10px]"
        />
      </ReelMotion>
    </section>
  );
}
