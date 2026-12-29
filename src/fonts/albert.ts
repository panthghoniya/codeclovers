import localFont from "next/font/local";

export const albert = localFont({
  src: "./albert-sans-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-albert",
  display: "swap",
});

/** Only the home page has italic text, so other pages do not download it. */
export const albertItalic = localFont({
  src: "./albert-sans-latin-wght-italic.woff2",
  weight: "100 900",
  style: "italic",
  display: "swap",
  preload: false,
});
