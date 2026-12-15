export type NavItem = {
  label: string;
  href: string;
};

type SiteConfig = {
  name: string;
  description: string;
  logo: { src: string; width: number; height: number };
  nav: readonly NavItem[];
  cta: NavItem;
  /** Footer link columns, left to right. */
  footerNav: readonly (readonly NavItem[])[];
  privacy: NavItem;
};

/** Single source of truth for global, site-wide content. */
export const siteConfig: SiteConfig = {
  name: "25 Hours",
  description: "Built for growth.",
  logo: { src: "/25logo.webp", width: 447, height: 530 },
  nav: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Insights", href: "/insights" },
  ],
  cta: { label: "Work with us", href: "/contact" },
  footerNav: [
    [
      { label: "Services", href: "/services" },
      { label: "Work", href: "/work" },
    ],
    [
      { label: "Insights", href: "/insights" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
    ],
  ],
  privacy: { label: "Privacy Policy", href: "/privacy-policy" },
};
