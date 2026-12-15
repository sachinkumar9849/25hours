import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import hourglassMark from "@/assets/images/25.png";
import { SocialIcon } from "./social-icon";
import styles from "./site-footer.module.css";

/* Text boxes trimmed to cap height / baseline, so spacing is measured from the ink. */
const TRIM = "[text-box:trim-both_cap_alphabetic]";

const TEXT_LINK = "transition-colors duration-200 hover:text-brand-bright focus-visible:text-brand-bright";

/** The year, refreshed daily: rendering the current time needs a cache (Cache Components). */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

function FooterColumn({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <h3 className={`${TRIM} text-sm text-brand-bright`}>{title}</h3>
      {children}
    </div>
  );
}

/*
 * Laid out after the Mantra Ideas footer (1452px content at 1889px): a
 * "project idea?" call to action beside Pages / Contact / Address columns,
 * the name set large between two hairlines, then copyright and socials.
 */
export function SiteFooter() {
  const { footerNav, contact, social, cta, name } = siteConfig;

  return (
    <footer className={cn(styles.glow, "relative overflow-hidden bg-ink text-white")}>
      <div className="@container mx-auto max-w-[1552px] px-5 md:px-[50px]">
        <div className="flex flex-col gap-12 pt-16 pb-12 lg:pt-20 lg:pb-[61px] xl:flex-row xl:justify-between xl:gap-10">
          <div className="xl:mt-1">
            <h2 className={`${TRIM} text-[28px] leading-[1.14] tracking-[-0.01em] md:text-4xl`}>
              <span className="block">You have a project idea?</span>
              <span className="block">Let’s talk about it!</span>
            </h2>
            <Link
              href={cta.href}
              className="mt-8 inline-flex h-12 items-center rounded-full bg-white px-7 text-[15px] font-medium text-ink transition-colors duration-200 hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Let’s Talk
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:flex sm:gap-x-[74px]">
            <FooterColumn title="Pages">
              <nav aria-label="Footer">
                <ul className="mt-[15px] leading-[29px]">
                  {footerNav.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={TEXT_LINK}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </FooterColumn>

            <FooterColumn title="Contact">
              <ul className="mt-[17px] leading-[26px]">
                <li>
                  <a href={`mailto:${contact.email}`} className={TEXT_LINK}>
                    {contact.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className={TEXT_LINK}>
                    {contact.phone}
                  </a>
                </li>
              </ul>
            </FooterColumn>

            {/* Full width on phones, with the offices side by side under Pages / Contact. */}
            <FooterColumn title="Address" className="max-sm:col-span-2">
              <ul className="mt-[17px] grid grid-cols-2 gap-x-6 gap-y-4 leading-[26px] sm:grid-cols-1">
                {contact.offices.map((office) => (
                  <li key={office.label}>
                    <span className="block text-white/50">{office.label}</span>
                    <address className="not-italic">
                      {office.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </li>
                ))}
              </ul>
            </FooterColumn>
          </div>
        </div>

        {/*
          The hourglass "25" mark beside HOURS, together 87% of the content width.
          HOURS is set in Quicksand, the rounded geometric face of the logo's
          "Hours", at the logo's weight. The mark is one cap height tall
          (Quicksand's cap is 0.7em); the PNG's transparent bottom rows are
          cropped off so its ink sits on the baseline.
        */}
        <div
          aria-hidden
          className="flex items-end justify-center gap-[0.2em] border-y border-white/10 pt-[max(32px,6.4cqi)] pb-[max(30px,6.1cqi)] text-[19.5cqi] leading-none"
        >
          <Image
            src={hourglassMark}
            alt=""
            sizes="(min-width: 1552px) 245px, 17vw"
            className="aspect-[446/360] h-[0.7em] w-auto object-cover object-top"
          />
          <p className={`${TRIM} font-brand font-[450]`}>HOURS</p>
        </div>

        <div data-back-to-top-floor className="flex flex-col-reverse items-start gap-5 pt-[25px] pb-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/50 md:text-base">
            © <CurrentYear /> {name}. All rights reserved.
          </p>
          <ul data-back-to-top-avoid className="flex gap-3">
            {social.map((link) => (
              <li key={link.network}>
                <a
                  href={link.href}
                  aria-label={link.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-[30px] items-center justify-center rounded-md bg-brand text-white transition-colors duration-200 hover:bg-white hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <SocialIcon network={link.network} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
