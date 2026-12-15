import { cacheLife } from "next/cache";
import Form from "next/form";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { SiteLogo } from "./site-logo";

/* Text boxes trimmed to cap height / baseline, so spacing is measured from the ink. */
const TRIM = "[text-box:trim-both_cap_alphabetic]";

const LINK =
  "relative after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100";

/** The year, refreshed daily: rendering the current time needs a cache (Cache Components). */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

/*
 * From a 1905px-wide reference: three link columns, a "Planning a project?"
 * column with an email field, and the logo with the copyright at the bottom
 * left. Phones stack the email column and logo under the links.
 *
 * The email field hands the address to the contact page (/contact?email=…)
 * until there's a mailing list to subscribe it to.
 */
export function SiteFooter() {
  const { footerNav, privacy, cta, name } = siteConfig;

  return (
    <footer className="relative bg-ink px-5 pt-10 pb-5 text-white md:px-[50px] lg:pt-20 lg:pb-16">
      <div className="grid grid-cols-3 gap-x-5 gap-y-10 lg:grid-cols-[21fr_21fr_21.4fr_36.6fr] lg:gap-x-0 lg:gap-y-0">
        <nav aria-label="Footer" className="col-span-3 grid grid-cols-subgrid">
          {footerNav.map((column, index) => (
            <ul key={index} className="flex flex-col gap-3 pr-2 lg:gap-[25px] lg:pr-[50px]">
              {column.map((item) => (
                <li key={item.href} className="text-xs leading-tight font-medium tracking-[1px] uppercase lg:text-sm lg:leading-none">
                  <Link href={item.href} className={LINK}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </nav>

        <div className="col-span-3 lg:col-span-1 lg:col-start-4 lg:row-span-2 lg:row-start-1 lg:-mt-1">
          <h2 className={`${TRIM} text-[28px] leading-[1.3] lg:text-5xl lg:leading-[1.2]`}>
            Planning a Project?
          </h2>
          <p className={`${TRIM} mt-4 text-sm leading-[1.3] tracking-[0.01em] text-pretty lg:mt-[31px] lg:text-base`}>
            Start with your email and tell us about your brand, your goals and where you want to grow.
          </p>

          <Form action={cta.href} className="mt-5 flex max-w-[596px] items-end gap-[21px] lg:mt-[30px]">
            <label htmlFor="footer-email" className="sr-only">
              Email
            </label>
            <input
              id="footer-email"
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="Email"
              className="h-14 min-w-0 flex-1 rounded-none border-b border-white bg-transparent pt-[17px] pb-[11px] pl-2.5 text-sm tracking-[0.025em] text-white outline-none placeholder:text-white/50 focus-visible:shadow-[0_1px_0_0_white] lg:h-[70px] lg:pt-[23px] lg:pb-[17px]"
            />
            <button
              type="submit"
              aria-label="Continue"
              className="flex size-14 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors duration-200 hover:bg-white hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:size-[70px]"
            >
              <svg aria-hidden viewBox="0 0 18 18" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 9h13M10 4l5 5-5 5" />
              </svg>
            </button>
          </Form>

          <p className={`${TRIM} mt-5 text-xs leading-normal tracking-[0.03em] text-white/50 lg:mt-[42px] lg:text-sm lg:tracking-[0.01em]`}>
            By sharing your email, you agree to our{" "}
            <Link href={privacy.href} className="underline-offset-2 transition-colors hover:text-white hover:underline">
              {privacy.label}
            </Link>
            .
          </p>
        </div>

        <div className="col-span-3 lg:row-start-2 lg:mb-[11px] lg:self-end">
          <SiteLogo />
          <p className={`${TRIM} mt-[27px] text-sm`}>
            © <CurrentYear /> {name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
