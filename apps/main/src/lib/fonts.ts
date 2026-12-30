import { Noto_Serif_TC } from "next/font/google";

/** 墨青帳房案例與朱印元件用的襯線字;只有匯入它的頁面才會載入。 */
export const fontSerifTC = Noto_Serif_TC({
  subsets: [],
  weight: "700",
  preload: false,
  variable: "--font-serif-tc",
  display: "swap",
  adjustFontFallback: false,
});
