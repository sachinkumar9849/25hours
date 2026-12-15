import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  size?: "md" | "lg";
};

const sizes = {
  md: "h-9 px-5 text-[12.5px]",
  lg: "h-12 px-7 text-sm",
} as const;

/** Brand-red pill call-to-action rendered as a link. */
export function ButtonLink({ size = "md", className, ...props }: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-brand font-bold uppercase tracking-[0.03em] whitespace-nowrap text-brand-foreground transition-colors duration-200 hover:bg-white hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
