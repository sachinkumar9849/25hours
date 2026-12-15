import { PageBackdrop } from "@/components/site/page-backdrop";
import { DisplayLine } from "@/components/ui/display-line";
import { LightUp } from "@/components/ui/light-up";
import { ScrollScene } from "@/components/ui/scroll-scene";
import { RESULTS } from "@/content/results";
import { cn } from "@/lib/utils";
import styles from "./results.module.css";

/*
 * Desktop sizes come from a 1911px-wide reference: caps 128.5px on a 146px
 * pitch, each word stretched to the reference's width (condensed and extended
 * cuts); figures and labels in Inter, matched to its widths.
 */
export function ResultsSection() {
  return (
    <section
      aria-labelledby="results-title"
      className="relative bg-brand pt-[60px] text-white [clip-path:inset(0)] md:px-[50px] md:pt-[180px] md:pb-[100px]"
    >
      <PageBackdrop className="[--color-line:rgb(255_255_255/0.1)]" />

      <ScrollScene className="flex flex-col items-center px-5 text-center md:px-0">
        <h2
          id="results-title"
          data-enter
          className={cn(
            styles.headline,
            "flex flex-col items-center gap-[calc(var(--cap-height)*0.129)] [--cap-height:10vw] md:[--cap-height:6.73vw]",
          )}
        >
          <span className="sr-only">Charting momentum where it matters</span>
          <DisplayLine className="[--display-condense:0.893]">Charting</DisplayLine>
          <DisplayLine className="[--display-condense:1.131]">Momentum</DisplayLine>
          <span className="flex gap-[calc(var(--cap-height)*0.195)]">
            <DisplayLine className="[--display-condense:0.863]">Where</DisplayLine>
            <DisplayLine className="[--display-condense:1.201]">It matters</DisplayLine>
          </span>
        </h2>

        <p className={cn(styles.trim, "mt-5 w-4/5 text-xs leading-normal md:mt-[69px] md:w-[45%] md:text-base")}>
          A snapshot of the gains we’ve helped drive across key ecommerce metrics for our partners
        </p>
      </ScrollScene>

      <LightUp start={0.76}>
        <ul className="mt-5 grid grid-cols-2 md:mt-[72px] md:grid-cols-4">
          {RESULTS.map((result) => (
            <li
              key={result.metric}
              className="flex flex-col items-center px-[4%] py-[8%] text-center max-md:nth-[n+3]:border-t max-md:odd:border-r md:px-[8%] md:pt-2 md:pb-[11px] md:not-first:border-l"
            >
              <span className="rounded-full bg-ink px-2 pt-[5px] pb-1 text-[8px] leading-none font-medium tracking-[0.1em] uppercase">
                {result.client}
              </span>
              <span
                data-light
                className={cn(
                  styles.trim,
                  styles.figure,
                  "mt-4 text-[9vw] leading-none font-medium tracking-[-0.01em] md:mt-7 md:text-[clamp(34px,5.6vw,101.8px)]",
                )}
              >
                {result.value}
              </span>
              <span
                className={cn(
                  styles.trim,
                  "mt-3 text-lg leading-[1.1] font-medium uppercase md:mt-[23px] md:text-[clamp(18px,1.5vw,1.5rem)]",
                )}
              >
                {result.metric}
              </span>
            </li>
          ))}
        </ul>
      </LightUp>
    </section>
  );
}
