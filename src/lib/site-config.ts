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
  contact: { email: string; phone: string; address: readonly string[] };
  social: readonly SocialLink[];
};

export type SocialNetwork = "linkedin" | "facebook" | "instagram" | "tiktok";

export type SocialLink = { network: SocialNetwork; label: string; href: string };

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
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ],
  // PLACEHOLDER: replace with 25 Hours' real email, phone and address.
  contact: {
    email: "hello@example.com",
    phone: "+000 000 000 0000",
    address: ["25 Hours", "Street address, City"],
  },
  // PLACEHOLDER: replace each "#" with the 25 Hours profile URL.
  social: [
    { network: "linkedin", label: "LinkedIn", href: "#" },
    { network: "facebook", label: "Facebook", href: "#" },
    { network: "instagram", label: "Instagram", href: "#" },
    { network: "tiktok", label: "TikTok", href: "#" },
  ],
};
