import type { Metadata } from "next";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./home.css";

const albert = localFont({
  src: [
    { path: "../../fonts/albert-sans-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "../../fonts/albert-sans-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-albert",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Code Clover | Websites and Shopify stores",
  description:
    "Code Clover designs and builds fast websites and Shopify stores for growing businesses. Based in Gujarat, India, working worldwide.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={albert.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
