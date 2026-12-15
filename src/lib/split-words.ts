export type IndexedWord = { text: string; index: number };

/**
 * Splits each line into words, numbering the words across all lines, for
 * per-word scroll reveals (`--word-index`).
 */
export function splitWords(lines: readonly string[]) {
  let count = 0;
  const words: IndexedWord[][] = lines.map((line) =>
    line.split(" ").map((text) => ({ text, index: count++ })),
  );
  return { lines: words, count };
}
