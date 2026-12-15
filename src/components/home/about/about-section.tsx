import type { CSSProperties, ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { DisplayLine } from "@/components/ui/display-line";
import { ScrollScene } from "@/components/ui/scroll-scene";
import { cn } from "@/lib/utils";
import styles from "./about.module.css";

const TAGLINE = "Empty your glass. We’re going to overfill it with creative juice!";

const ABOUT_COPY =
  "With 50+ brand awareness campaigns [National and US clients] launches under our belt, we know the importance of having a strong message that resonates with both your internal and external audiences, ensuring that your sales force is armed with the information they need to effectively sell and excite people about your brand.";

/** Words on a brand-red band that wipes in behind them. */
function Highlight({ children }: { children: ReactNode }) {
  return <span className={styles.highlight}>{children}</span>;
}

/* The tagline is set in four lines on mobile and three from md up. */
const MOBILE_LINES: ReactNode[] = [
  "Empty your glass.",
  "We’re going to",
  "overfill it with",
  <Highlight key="highlight">creative juice!</Highlight>,
];

const DESKTOP_LINES: ReactNode[] = [
  "Empty your glass.",
  "We’re going to overfill it",
  <>
    with <Highlight>creative juice!</Highlight>
  </>,
];

function TaglineLines({ lines, className }: { lines: ReactNode[]; className: string }) {
  return (
    <span className={cn("flex-col items-start gap-[calc(var(--cap-height)*0.129)]", className)}>
      {lines.map((line, index) => (
        <DisplayLine
          key={index}
          className={styles.line}
          style={{ "--line-index": index } as CSSProperties}
        >
          {line}
        </DisplayLine>
      ))}
    </span>
  );
}

/*
 * Agency intro on the dark page: tagline, a "50+ campaigns" callout and the
 * about copy with a link to the About page. Lines rise in one after another
 * when the tagline scrolls into view, then the red band wipes in.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative px-5 py-24 md:px-[50px] md:py-[9vw]"
    >
      <ScrollScene>
        <h2
          id="about-title"
          data-enter
          className={cn(styles.reveal, "[--cap-height:12vw] md:[--cap-height:6.71vw]")}
        >
          <span className="sr-only">{TAGLINE}</span>
          <TaglineLines lines={MOBILE_LINES} className="flex md:hidden" />
          <TaglineLines lines={DESKTOP_LINES} className="hidden md:flex" />
        </h2>

        <div
          data-enter
          className={cn(styles.fade, "mt-16 grid gap-12 md:mt-[6vw] md:grid-cols-12 md:gap-[2.5vw]")}
        >
          <div className="md:col-span-4">
            <p className="sr-only">50+</p>
            <DisplayLine className="[--cap-height:24vw] md:[--cap-height:9vw]">50+</DisplayLine>
            <p className="mt-6 border-t border-line pt-5 text-sm font-semibold tracking-[0.08em] uppercase md:mt-[1.6vw]">
              Brand awareness campaigns launched
            </p>
            <p className="mt-1.5 text-sm tracking-[0.08em] text-white/60 uppercase">
              National &amp; US clients
            </p>
          </div>

          <div className="md:col-span-6 md:col-start-7 md:self-end">
            <p className="text-lg leading-relaxed text-white/80 md:text-[clamp(18px,1.3vw,25px)]">
              {ABOUT_COPY}
            </p>
            <ButtonLink href="/about" size="xl" className="mt-10 md:mt-[2.6vw]">
              More about us
            </ButtonLink>
          </div>
        </div>
      </ScrollScene>
    </section>
  );
}
