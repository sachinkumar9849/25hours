import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function SiteLogo({ className }: { className?: string }) {
  const { logo, name } = siteConfig;

  return (
    <Link
      href="/"
      aria-label={`${name}, home`}
      className={cn("inline-flex shrink-0 items-center", className)}
    >
      <Image
        src={logo.src}
        alt={name}
        width={logo.width}
        height={logo.height}
        loading="eager"
        className="h-14 w-auto md:h-17"
      />
    </Link>
  );
}
