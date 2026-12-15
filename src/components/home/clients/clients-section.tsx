import Image from "next/image";
import type { CSSProperties } from "react";
import { Carousel, type CarouselSlide } from "@/components/ui/carousel";
import { DisplayLine } from "@/components/ui/display-line";
import { ScrollScene } from "@/components/ui/scroll-scene";
import { CLIENTS, CLIENT_LOGO_SIZE } from "@/content/clients";
import { cn } from "@/lib/utils";
import styles from "./clients.module.css";

/*
 * Logo files are squares with the logo centred in them; a logo of scale 1 is
 * drawn 62% of its tile's width (its visible part is about 77% of that).
 */
const SLIDES: CarouselSlide[] = CLIENTS.map((client) => ({
  key: client.logo,
  label: client.name,
  content: (
    <div
      style={{ "--logo-scale": client.scale } as CSSProperties}
      className="@container relative aspect-[3/2] border-l border-white/10"
    >
      <span className="absolute top-5 left-5 rounded-full bg-[#383845] px-2 pt-[5px] pb-1 text-[8px] leading-none font-medium tracking-[0.05em] uppercase md:top-[30px] md:left-[30px]">
        {client.name}
      </span>
      <Image
        src={client.logo}
        alt=""
        width={CLIENT_LOGO_SIZE}
        height={CLIENT_LOGO_SIZE}
        sizes="(min-width: 1280px) 15vw, (min-width: 768px) 25vw, 42vw"
        draggable={false}
        className="absolute top-1/2 left-1/2 h-auto w-[calc(var(--logo-scale)*62cqi)] max-w-none -translate-1/2"
      />
    </div>
  ),
}));

/**
 * "Clients": wide display title, a line of copy, then a full-bleed carousel of
 * client logos (from public/clients) sliding along on its own.
 */
export function ClientsSection() {
  return (
    <section
      aria-labelledby="clients-title"
      className="relative pt-[60px] pb-[60px] md:pt-[180px] md:pb-[140px]"
    >
      <ScrollScene className="flex flex-col items-center px-5 text-center">
        <h2
          id="clients-title"
          data-enter
          className={cn(styles.fade, "[--cap-height:7.9vw] md:[--cap-height:6.91vw]")}
        >
          <span className="sr-only">Our Clients</span>
          
          {/* Set wide, like the reference's extended cut. */}
          <DisplayLine className="[--display-condense:1.16] flex justify-center mb-2"> Our </DisplayLine>
           <DisplayLine className="[--display-condense:1.16]">  Clients</DisplayLine>
        </h2>
        <p
          data-enter
          className={cn(styles.trim, styles.fade, "mt-[30px] text-xs leading-normal md:mt-[116px] md:text-base")}
        >
          We would love to add your brand here
        </p>
      </ScrollScene>

      <Carousel
        slides={SLIDES}
        label="Clients"
        className="mt-[30px] [--per-view:1.5] md:mt-[123px] md:[--per-view:2.5] lg:[--per-view:3.25] xl:[--per-view:4.25]"
        viewportClassName="border-y border-white/10 bg-ink"
      />
    </section>
  );
}
