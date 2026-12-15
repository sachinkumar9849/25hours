import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  size?: "md" | "lg" | "xl";
  variant?: "brand" | "light";
};

const sizes = {
  md: "h-9 px-5 text-[12.5px] font-bold tracking-[0.03em]",
  lg: "h-12 px-7 text-sm font-bold tracking-[0.03em]",
  /** Section call-to-action. */
  xl: "h-[50px] px-10 text-[12.5px] font-semibold tracking-[0.05em]",
} as const;

const variants = {
  /** Red pill that turns white on hover, for dark backgrounds. */
  brand: "bg-brand text-brand-foreground hover:bg-white hover:text-brand",
  /** White pill with red text that turns ink on hover, for brand-red backgrounds. */
  light: "bg-white text-brand hover:bg-ink hover:text-white",
} as const;

/** Pill call-to-action rendered as a link. */
export function ButtonLink({ size = "md", variant = "brand", className, ...props }: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full uppercase whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
        sizes[size],
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
