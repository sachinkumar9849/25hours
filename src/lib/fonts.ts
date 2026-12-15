import { Anton, Inter } from "next/font/google";

/**
 * UI / body typeface. The optical-size axis is included so large text
 * automatically uses Inter's tighter Display cut (`font-optical-sizing: auto`).
 */
export const fontSans = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
});

/** Heavy condensed display typeface for oversized headlines. */
export const fontDisplay = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});
