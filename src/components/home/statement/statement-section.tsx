import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ScrollScene } from "@/components/ui/scroll-scene";
import { WORK, type WorkItem } from "@/content/work";
import { splitWords } from "@/lib/split-words";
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

/** A work item placed on the page; its description shows on hover / keyboard focus. */
type StatementCard = WorkItem & {
  side: "left" | "right";
  size: "lg" | "sm";
  /** Offset from the top of the text at rest, in vw. */
  top: string;
};

/*
 * Seven cards alternating sides, 13vw apart, so each side's cards are 26vw
 * apart (large cards are 20vw, small 15vw). On phones they fill a two-column
 * grid in this order, and the odd last card spans the row: Web Development,
 * a browser window on black, crops well to that wide shape.
 */
const CARDS: StatementCard[] = [
  { ...WORK.packaging, side: "left", size: "lg", top: "-2.3vw" },
  { ...WORK.brandIdentity, side: "right", size: "sm", top: "10.7vw" },
  { ...WORK.digitalMarketing, side: "left", size: "sm", top: "23.7vw" },
  { ...WORK.animation2d, side: "right", size: "lg", top: "36.7vw" },
  { ...WORK.applicationDevelopment, side: "left", size: "sm", top: "49.7vw" },
  { ...WORK.seoAso, side: "right", size: "sm", top: "62.7vw" },
  { ...WORK.webDevelopment, side: "left", size: "sm", top: "75.7vw" },
];

const { lines: LINES, count: WORD_COUNT } = splitWords(STATEMENT_LINES);

/*
 * Desktop type comes from the same 1910px reference: caps 76.5px on a 95px
 * line (Inter Display, medium).
 */
export function StatementSection() {
  return (
    <section className="relative pt-20 pb-20 md:pt-[10vw] md:pb-[calc(9vw+22lvh)]">
      <ScrollScene className="relative">
        <p
          data-scroll-target
          style={{ "--word-count": WORD_COUNT } as CSSProperties}
          className={`${styles.text} relative z-10 px-5 text-center text-[8.4vw] leading-[0.95] font-medium text-white uppercase md:px-0 md:text-[5.505vw] md:leading-[4.974vw]`}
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
