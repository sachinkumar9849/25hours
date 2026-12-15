import portraitBrickStreet from "@/assets/images/hero/portrait-brick-street.jpg";
import portraitBurgundyCoat from "@/assets/images/hero/portrait-burgundy-coat.jpg";
import portraitPinkBackdrop from "@/assets/images/hero/portrait-pink-backdrop.jpg";
import portraitRedHair from "@/assets/images/hero/portrait-red-hair.jpg";
import portraitRedSweater from "@/assets/images/hero/portrait-red-sweater.jpg";
import portraitStudio from "@/assets/images/hero/portrait-studio.jpg";
import { DisplayLine } from "@/components/ui/display-line";
import { cn } from "@/lib/utils";
import { HeroMedia, type HeroImage } from "./hero-media";

const hero = {
  title: "Built for growth",
  lines: ["Built for", "Growth"],
  /** One image set per slot; each slot cycles through its set. */
  slides: [
    [
      { src: portraitRedSweater, alt: "Woman in a red sweater laughing" },
      { src: portraitStudio, alt: "Close-up portrait of a woman against a red wall" },
      { src: portraitPinkBackdrop, alt: "Woman with natural curls against a pink backdrop" },
    ],
    [
      { src: portraitRedHair, alt: "Woman with red hair smiling and pointing" },
      { src: portraitBrickStreet, alt: "Man in a leather jacket in front of a brick building" },
      { src: portraitBurgundyCoat, alt: "Woman in a burgundy coat carrying shopping bags", focus: "50% 35%" },
    ],
  ],
} satisfies { title: string; lines: [string, string]; slides: [HeroImage[], HeroImage[]] };

/** Each image holds for this long; the second slot changes half a beat later. */
const SLIDE_INTERVAL = 3200;

/*
 * From `md` up, every dimension is in vw so the composition is identical at any
 * width. The values come from a 1910px-wide reference:
 *   caps 336px · media 326px tall · 46px top/row spacing · 48px gutters
 * Below `md` the rows stack: headline line first, then its image.
 */
const wordClass = "shrink-0 px-5 text-white [--cap-height:25vw] md:px-0 md:[--cap-height:17.59vw]";
const mediaClass = "aspect-[16/10] md:aspect-auto md:h-[17.07vw] md:min-w-0 md:flex-1";

export function HeroBanner() {
  const [lineOne, lineTwo] = hero.lines;
  const [slidesOne, slidesTwo] = hero.slides;

  return (
    <section className="relative isolate overflow-hidden pt-10 pb-16 md:pt-[2.41vw] md:pb-[6.4vw] lg:min-h-[calc(100svh-var(--spacing-header))]">

      <h1 className="sr-only">{hero.title}</h1>

      <div className="flex flex-col gap-10 md:gap-[2.36vw]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:gap-[2.34vw] md:pl-[2.03vw]">
          <DisplayLine className={wordClass}>{lineOne}</DisplayLine>
          <HeroMedia
            images={slidesOne}
            bleed="right"
            interval={SLIDE_INTERVAL}
            introDelay={150}
            sizes="(min-width: 768px) 34vw, 95vw"
            className={cn(mediaClass, "ml-5 md:ml-0")}
          />
        </div>

        <div className="flex flex-col-reverse gap-6 md:flex-row md:items-end md:gap-[2.5vw] md:pr-[2.13vw]">
          <HeroMedia
            images={slidesTwo}
            bleed="left"
            interval={SLIDE_INTERVAL}
            offset={SLIDE_INTERVAL / 2}
            introDelay={350}
            sizes="(min-width: 768px) 40vw, 95vw"
            className={cn(mediaClass, "mr-5 md:mr-0")}
          />
          <DisplayLine className={cn(wordClass, "self-end md:self-auto")}>{lineTwo}</DisplayLine>
        </div>
      </div>
    </section>
  );
}
