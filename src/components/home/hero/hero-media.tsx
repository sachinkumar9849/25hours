"use client";

import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import { useAutoAdvance } from "@/hooks/use-auto-advance";
import { cn } from "@/lib/utils";
import styles from "./hero-media.module.css";

export type HeroImage = {
  src: StaticImageData;
  alt: string;
  /** CSS `object-position`, used to keep the subject in frame when cropped. */
  focus?: string;
};

type HeroMediaProps = {
  images: readonly HeroImage[];
  /** The side on which the image runs off the screen edge (that side stays square). */
  bleed: "left" | "right";
  sizes: string;
  /** Time each image stays on screen, in ms. */
  interval?: number;
  /** Extra wait before the first change, in ms, to stagger several slideshows. */
  offset?: number;
  /** Delay of the first reveal on page load, in ms. */
  introDelay?: number;
  className?: string;
};

/** Auto-advancing image slot with a brand-red wipe between images. */
export function HeroMedia({
  images,
  bleed,
  sizes,
  interval = 5000,
  offset = 0,
  introDelay = 0,
  className,
}: HeroMediaProps) {
  const { ref, current, previous } = useAutoAdvance<HTMLDivElement>(images.length, {
    interval,
    offset,
  });
  const isIntro = previous === null;

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden bg-white/5",
        bleed === "right" ? "rounded-l-md" : "rounded-r-md",
        className,
      )}
      style={{ "--wipe-delay": `${isIntro ? introDelay : 0}ms` } as CSSProperties}
    >
      {images.map((image, index) => {
        const state = index === current ? "active" : index === previous ? "previous" : "idle";

        return (
          <div
            key={image.src.src}
            className={styles.slide}
            data-state={state}
            data-from={bleed}
            aria-hidden={state !== "active"}
          >
            <div className={cn(styles.curtain, "bg-brand")} />
            <div className={styles.frame}>
              <div className={styles.picture}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={sizes}
                  placeholder="blur"
                  loading={index === 0 ? "eager" : "lazy"}
                  className="object-cover"
                  style={{ objectPosition: image.focus }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
