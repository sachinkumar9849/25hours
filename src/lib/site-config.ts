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
};
