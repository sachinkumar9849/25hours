import type { StaticImageData } from "next/image";
import animation2d from "@/assets/images/statement/2DAnimation.webp";
import applicationDevelopment from "@/assets/images/statement/ApplicationDevelopment.webp";
import brandIdentity from "@/assets/images/statement/BrandIdentity.webp";
import digitalMarketing from "@/assets/images/statement/DigitalMarketing.webp";
import packaging from "@/assets/images/statement/Packaging.webp";
import seoAso from "@/assets/images/statement/SEOASO.webp";
import webDevelopment from "@/assets/images/statement/WebDevelopment1.webp";

export type WorkItem = {
  image: StaticImageData;
  /** What the image shows, for where it is not just decoration. */
  alt: string;
  /** Service the piece represents. */
  label: string;
  /** One-line summary of the project. */
  description: string;
  href: string;
};

/** Portfolio pieces shown on the home page (statement cards, work reel). */
export const WORK = {
  digitalMarketing: {
    image: digitalMarketing,
    alt: "Whirlpool kitchen chimney ad: Experience uninterrupted cooking moments",
    label: "Digital Marketing",
    description: "Product ad creatives for Whirlpool home appliances",
    href: "/work/digital-marketing",
  },
  packaging: {
    image: packaging,
    alt: "Three NOON pouches in dark green and kraft paper",
    label: "Packaging",
    description: "Pouch packaging design for a premium coffee range",
    href: "/work/packaging",
  },
  brandIdentity: {
    image: brandIdentity,
    alt: "De Bhatti logo on black",
    label: "Brand Identity",
    description: "Logo and visual identity for De Bhatti",
    href: "/work/brand-identity",
  },
  applicationDevelopment: {
    image: applicationDevelopment,
    alt: "ENWS app screens on three phones",
    label: "Application Development",
    description: "Mobile app design and development, from sign-up to dashboard",
    href: "/work/application-development",
  },
  animation2d: {
    image: animation2d,
    alt: "Illustrated woman greeting with a namaste in a connectIPS campaign",
    label: "2D Animation",
    description: "Character animation for a digital payments campaign",
    href: "/work/2d-animation",
  },
  webDevelopment: {
    image: webDevelopment,
    alt: "Cleaning company website shown in a browser window",
    label: "Web Development",
    description: "Website design and build for a professional cleaning company",
    href: "/work/web-development",
  },
  seoAso: {
    image: seoAso,
    alt: "Galaxy 4K channel analytics dashboard",
    label: "SEO and ASO",
    description: "Search and channel growth, tracked from rankings to revenue",
    href: "/work/seo-and-aso",
  },
} satisfies Record<string, WorkItem>;
