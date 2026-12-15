import { Fragment, type CSSProperties } from "react";
import { PageBackdrop } from "@/components/site/page-backdrop";
import { ButtonLink } from "@/components/ui/button-link";
import { DisplayLine } from "@/components/ui/display-line";
import { ScrollScene } from "@/components/ui/scroll-scene";
import { cn } from "@/lib/utils";
import { splitWords, type IndexedWord } from "@/lib/split-words";
import styles from "./services.module.css";

/**
 * One entry per line as set on desktop; on mobile the text wraps freely.
 * Keep each line within ~14.2em (the longest, "Application Development /") so
 * it fits the section at every desktop width.
 */
const SERVICE_LINES = [
  "Digital Marketing / ",
  "Brand Identity  /",
  "SEO and ASO /",
  "Web Development /",
  "Application Development /",
  "Packaging / ",
  "Motion Graphics /",
  "Photography and ",
  "Videography /",
  "2D Animation",
];

/** The services themselves, for the screen-reader list. */
const SERVICES = SERVICE_LINES.join(" ")
  .split("/")
  .map((service) => service.trim().replace(/\s+/g, " "))
  .filter(Boolean);

/*
 * Words grouped into units that never break inside, for when the text wraps
 * freely (mobile): a slash stays with the word before it, and the last two
 * words stay together, so no line starts with a slash or ends the list alone.
 */
const LINE_UNITS = splitWords(SERVICE_LINES).lines.map((line, lineIndex, lines) => {
  const units = line.reduce<IndexedWord[][]>((grouped, word) => {
    if (word.text === "/" && grouped.length > 0) grouped[grouped.length - 1].push(word);
    else grouped.push([word]);
    return grouped;
  }, []);
  if (lineIndex === lines.length - 1 && units.length > 1) {
    const [beforeLast, last] = units.splice(-2);
    units.push([...beforeLast, ...last]);
  }
  return units;
});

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
          At 25 Hours, Ideation is a necessity. Marketing is more than a brochure, pen, tradeshow or even a website. Through intelligent planning that is smartly executed, we can help you reap brilliant, quantifiable results. We are also into building sophisticated systems and applications.
        </p>

        {/* Visual list with the scroll reveal; screen readers get the list below. */}
        <p
          aria-hidden
          data-scroll-target
          className={cn(
            styles.trim,
            "mt-10 text-[8.5vw] leading-none font-medium uppercase md:mt-[127px] md:text-[clamp(34px,5.6vw,101.8px)] md:leading-[0.884] md:tracking-[-0.01em]",
          )}
        >
          {LINE_UNITS.map((units, lineIndex) => (
            <span key={lineIndex} className="md:block">
              {units.map((unit, unitIndex) => (
                <Fragment key={unit[0].index}>
                  {unitIndex > 0 && " "}
                  <span className="whitespace-nowrap">
                    {unit.map((word, wordIndex) => (
                      <Fragment key={word.index}>
                        {wordIndex > 0 && " "}
                        <span
                          className={styles.word}
                          style={{ "--word-index": word.index } as CSSProperties}
                        >
                          {word.text === "/" ? <Slash /> : word.text}
                        </span>
                      </Fragment>
                    ))}
                  </span>
                </Fragment>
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
