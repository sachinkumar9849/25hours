export type Client = {
  name: string;
  /** White logo on transparent, served from public/clients (540×540, logo centred). */
  logo: string;
  /**
   * Size relative to the widest logo, so every logo carries the same visual
   * weight: tall marks are set smaller than long wordmarks. Derived from the
   * shape of the visible logo, √(width ÷ height ÷ 3); adjust by eye.
   */
  scale: number;
};

/** Client logos for the home page carousel, in display order. */
export const CLIENTS: Client[] = [
  { name: "Whirlpool", logo: "/clients/Whirlpool.webp", scale: 1 },
  { name: "connectIPS", logo: "/clients/ConnectIPS.webp", scale: 0.65 },
  { name: "7Seas Entertainment", logo: "/clients/7Seas.webp", scale: 0.95 },
  { name: "Galaxy 4K", logo: "/clients/Galaxy4k.webp", scale: 0.61 },
  { name: "Maven Consulting Group", logo: "/clients/Maven.webp", scale: 0.88 },
  { name: "Namaste Films", logo: "/clients/NamasteFilms.webp", scale: 0.61 },
  { name: "AP1 HD", logo: "/clients/AP1.webp", scale: 0.92 },
];

/** Pixel size of every file in public/clients. */
export const CLIENT_LOGO_SIZE = 540;
