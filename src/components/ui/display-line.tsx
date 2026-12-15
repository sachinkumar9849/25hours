import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type DisplayLineProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

/**
 * A single line of oversized condensed display type. Set its size with the
 * `--cap-height` custom property, e.g. `[--cap-height:12vw]`.
 * Decorative by default: pair it with real heading text for assistive tech.
 */
export function DisplayLine({ children, className, style }: DisplayLineProps) {
  return (
    <span aria-hidden className={cn("display-line", className)} style={style}>
      <span className="display-line-glyphs">{children}</span>
    </span>
  );
}
