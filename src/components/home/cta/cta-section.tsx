import { ButtonLink } from "@/components/ui/button-link";
import { DisplayLine } from "@/components/ui/display-line";
import { siteConfig } from "@/lib/site-config";

/*
 * Closing call to action, from a 1911px-wide reference: caps 128.5px on a
 * 144px pitch, the button 64px below. One line condensed and one extended, as
 * there, sized so the two lines come out the same width; on phones the pair
 * shrinks to fit the screen.
 */
export function CtaSection() {
  return (
    <section
      aria-labelledby="cta-title"
      className="relative flex flex-col items-center px-5 py-15 text-center md:px-[50px] md:pt-[180px] md:pb-[140px]"
    >
      <h2
        id="cta-title"
        className="flex flex-col items-center gap-[calc(var(--cap-height)*0.12)] [--cap-height:8.2vw] md:[--cap-height:6.73vw]"
      >
        <span className="sr-only">Let’s build something that drives your growth</span>
        <DisplayLine className="[--display-condense:0.88]">Let’s build something that</DisplayLine>
        <DisplayLine className="[--display-condense:1.18]">Drives your growth</DisplayLine>
      </h2>

      <ButtonLink href={siteConfig.cta.href} size="xl" className="mt-[30px] w-4/5 md:mt-16 md:w-auto">
        Get in touch
      </ButtonLink>
    </section>
  );
}
