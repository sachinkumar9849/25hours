import type { CSSProperties } from "react";
import { PageBackdrop } from "@/components/site/page-backdrop";
import { ButtonLink } from "@/components/ui/button-link";
import { DisplayLine } from "@/components/ui/display-line";
import { ScrollScene } from "@/components/ui/scroll-scene";
import { cn } from "@/lib/utils";
import { splitWords } from "@/lib/split-words";
import styles from "./services.module.css";

/** One entry per line as set on desktop; on mobile the text wraps freely. */
const SERVICE_LINES = [
  "New Brand Launches /",
  "Store Overhauls /",
  "Shopify Theme",
  "Customization / Shopify",
  "Migration / Landing Page",
  "Design & Development /",
  "Product Page",
  "Optimization /",
  "Conversion Rate",
  "Optimization / Ongoing",
  "Growth Support",
];

const SERVICES = SERVICE_LINES.join(" ").split(" / ");
const { lines: LINES } = splitWords(SERVICE_LINES);

/**
 * Cap-height slash, drawn to match the reference (a lighter stroke than the
 * letters, leaning 0.46 of its height). Inter's own slash reaches below the
 * baseline and above the capitals.
 */
function Slash() {
  return (
    <svg viewBox="0 0 40.5 74" aria-hidden className={styles.slash}>
      <path d="M0 74h6.5L40.5 0H34z" fill="currentColor" />
    </svg>
  );
}


/*
 * Brand-red panel that scrolls over the dark page. It carries its own copy of
 * the page backdrop (fixed to the viewport, clipped to the panel by
 * `clip-path`), so grid and rings stay put and line up across its edges.
 *
 * Desktop spacing is fixed, measured cap top / baseline to edge (text boxes are
 * trimmed to cap height and baseline), from a 1907px-wide reference screen.
 */
export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative bg-brand px-5 py-15 text-white [clip-path:inset(0)] md:px-[50px] md:pt-[142px] md:pb-[140px]"
    >
      <PageBackdrop className="[--color-line:rgb(255_255_255/0.1)]" />

      <ScrollScene className="flex flex-col items-center text-center">
        <h2
          id="services-title"
          data-enter
          className={cn(
            styles.headline,
            "flex flex-col items-center gap-[calc(var(--cap-height)*0.129)] [--cap-height:13vw] md:[--cap-height:max(6.71vw,72px)]",
          )}
        >
          <span className="sr-only">Helping you rise above the current</span>
          {/* One cap height; the middle line is set wider, like the reference's extended cut. */}
          <DisplayLine className="[--display-condense:0.893]">Helping you</DisplayLine>
          <DisplayLine className="[--display-condense:1.226]">Rise above</DisplayLine>
          <DisplayLine className="[--display-condense:0.893]">The current</DisplayLine>
        </h2>

        <p className={cn(styles.trim, "mt-10 w-4/5 text-sm leading-normal md:mt-[119px] md:w-[max(29%,24rem)] md:text-base")}>
          From initial strategy to launch and ongoing refinement, we design and develop ecommerce
          storefronts built to lead, evolve, and move with your business.
        </p>

        {/* Visual list with the scroll reveal; screen readers get the list below. */}
        <p
          aria-hidden
          data-scroll-target
          className={cn(
            styles.trim,
            "mt-10 max-w-[1400px] text-[9vw] leading-none font-medium uppercase md:mt-[127px] md:text-[clamp(34px,5.6vw,101.8px)] md:leading-[0.884] md:tracking-[-0.01em]",
          )}
        >
          {LINES.map((line, lineIndex) => (
            <span key={lineIndex} className="md:block">
              {line.map((word, wordIndex) => (
                <span key={word.index}>
                  {wordIndex > 0 && " "}
                  <span
                    className={styles.word}
                    style={{ "--word-index": word.index } as CSSProperties}
                  >
                    {word.text === "/" ? <Slash /> : word.text}
                  </span>
                </span>
              ))}{" "}
            </span>
          ))}
        </p>
        <ul className="sr-only">
          {SERVICES.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>

        <ButtonLink href="/services" size="xl" variant="light" className="mt-10 md:mt-[125px]">
          Explore services
        </ButtonLink>
      </ScrollScene>
    </section>
  );
}
