import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import activewearSky from "@/assets/images/statement/activewear-sky.jpg";
import donutStack from "@/assets/images/statement/donut-stack.jpg";
import headphonesYellow from "@/assets/images/statement/headphones-yellow.jpg";
import paintBrushes from "@/assets/images/statement/paint-brushes.jpg";
import tennisCourt from "@/assets/images/statement/tennis-court.jpg";
import { ScrollScene } from "./scroll-scene";
import styles from "./statement.module.css";

/** One entry per line as set on desktop; on mobile the text wraps freely. */
const STATEMENT_LINES = [
  "We launch",
  "engaging",
  "ecommerce",
  "flagship",
  "experiences for",
  "brands shaping",
  "what’s next, from",
  "emerging",
  "consumer startups",
  "to Olympic",
  "athletes, Grammy",
  "winners and billion",
  "dollar enterprises.",
];

type StatementCard = {
  image: StaticImageData;
  label: string;
  /** Revealed under the label on hover / keyboard focus. */
  description: string;
  href: string;
  side: "left" | "right";
  size: "lg" | "sm";
  /** Offset from the top of the text at rest (from a 1910px-wide reference). */
  top: string;
};

const CARDS: StatementCard[] = [
  {
    image: paintBrushes,
    label: "Art Direction",
    description: "Art direction + brand identity for an independent paint studio",
    href: "/work/art-direction",
    side: "left",
    size: "lg",
    top: "-2.3vw",
  },
  {
    image: donutStack,
    label: "Food & Drink",
    description: "Brand refresh + Shopify storefront for an artisan bakery",
    href: "/work/food-and-drink",
    side: "right",
    size: "sm",
    top: "16.07vw",
  },
  {
    image: activewearSky,
    label: "Activewear",
    description: "Headless ecommerce build for a performance activewear label",
    href: "/work/activewear",
    side: "left",
    size: "sm",
    top: "29.42vw",
  },
  {
    image: headphonesYellow,
    label: "Audio Tech",
    description: "Launch campaign + product site for premium wireless headphones",
    href: "/work/audio-tech",
    side: "right",
    size: "lg",
    top: "42.83vw",
  },
  {
    image: tennisCourt,
    label: "Tennis Club",
    description: "Membership platform + court booking for a private tennis club",
    href: "/work/tennis-club",
    side: "left",
    size: "sm",
    top: "61.2vw",
  },
];

/* Split into words once, numbering them across lines for the reveal. */
const LINES = STATEMENT_LINES.reduce<{ words: { text: string; index: number }[] }[]>(
  (lines, line) => {
    const start = lines.reduce((count, l) => count + l.words.length, 0);
    const words = line.split(" ").map((text, i) => ({ text, index: start + i }));
    return [...lines, { words }];
  },
  [],
);
const WORD_COUNT = LINES.reduce((count, line) => count + line.words.length, 0);

/*
 * Desktop type comes from the same 1910px reference: caps 76.5px on a 95px
 * line (Inter Display, medium).
 */
export function StatementSection() {
  return (
    <section className="relative pt-20 pb-20 md:pt-[10vw] md:pb-[12vw]">
      <ScrollScene className="relative">
        <p
          data-scroll-target
          style={{ "--word-count": WORD_COUNT } as CSSProperties}
          className={`${styles.text} relative z-10 px-5 text-center text-[8.4vw] leading-[0.95] font-medium text-white uppercase md:px-0 md:text-[5.505vw] md:leading-[4.974vw]`}
        >
          {LINES.map((line, lineIndex) => (
            <span key={lineIndex} className="md:block">
              {line.words.map((word, wordIndex) => (
                <span key={word.index}>
                  {wordIndex > 0 && " "}
                  <span
                    className={styles.word}
                    style={{ "--word-index": word.index } as CSSProperties}
                  >
                    {word.text}
                  </span>
                </span>
              ))}{" "}
            </span>
          ))}
        </p>

        <div className={styles.cards}>
          {CARDS.map((card) => (
            <Link
              key={card.label}
              href={card.href}
              data-enter
              data-side={card.side}
              data-size={card.size}
              style={{ "--card-top": card.top } as CSSProperties}
              className={styles.card}
            >
              {/* Decorative: the label and description name the link. */}
              <Image
                src={card.image}
                alt=""
                fill
                sizes="(min-width: 768px) 20vw, 50vw"
                placeholder="blur"
                className={styles.image}
              />
              <span className={styles.content}>
                <span className={styles.movement}>
                  <span className={styles.title}>{card.label}</span>
                  <span className={styles.details}>
                    <span className={styles.detailsClip}>
                      <span className={styles.description}>{card.description}</span>
                    </span>
                  </span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </ScrollScene>
    </section>
  );
}
