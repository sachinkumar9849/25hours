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
  /** Footer "Pages" column. */
  footerNav: readonly NavItem[];
  contact: { email: string; phone: string; offices: readonly Office[] };
  social: readonly SocialLink[];
};

export type SocialNetwork = "linkedin" | "facebook" | "instagram" | "tiktok";

export type SocialLink = { network: SocialNetwork; label: string; href: string };

/** An office address: a short label (the country) and its address lines. */
export type Office = { label: string; lines: readonly string[] };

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
    { label: "About Us", href: "/about" },
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ],
  contact: {
    email: "tshitiz@25hours.live",
    phone: "+977 9828833396",
    offices: [
      { label: "Nepal", lines: ["Manbhawan, Lalitpur, Nepal"] },
      { label: "US", lines: ["3314 Market St", "Camp Hill, PA 17011"] },
    ],
  },
  // PLACEHOLDER: replace each "#" with the 25 Hours profile URL.
  social: [
    { network: "linkedin", label: "LinkedIn", href: "#" },
    { network: "facebook", label: "Facebook", href: "#" },
    { network: "instagram", label: "Instagram", href: "#" },
    { network: "tiktok", label: "TikTok", href: "#" },
  ],
};
