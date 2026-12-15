"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/** Hamburger toggle and full-screen menu, shown below the `md` breakpoint. */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 768px)").matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="relative grid size-10 place-items-center rounded-full border border-white/15 transition-colors hover:border-white/40"
      >
        <span
          className={cn(
            "absolute h-0.5 w-4 rounded-full bg-white transition-transform duration-300",
            open ? "rotate-45" : "-translate-y-[3px]",
          )}
        />
        <span
          className={cn(
            "absolute h-0.5 w-4 rounded-full bg-white transition-transform duration-300",
            open ? "-rotate-45" : "translate-y-[3px]",
          )}
        />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="fixed inset-x-0 top-header-sm bottom-0 z-40 overflow-y-auto border-t border-hairline bg-ink px-5 pt-8 pb-10"
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {siteConfig.nav.map((item) => (
              <li key={item.href} className="border-b border-hairline">
                <Link
                  href={item.href}
                  onClick={close}
                  className="flex items-center justify-between py-4 font-display text-5xl text-white uppercase transition-colors after:size-3 after:rounded-full after:bg-brand after:opacity-0 after:transition-opacity hover:after:opacity-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink href={siteConfig.cta.href} onClick={close} size="lg" className="mt-10 w-full">
          {siteConfig.cta.label}
        </ButtonLink>
      </div>
    </div>
  );
}
