import type { Metadata } from "next";
import "lenis/dist/lenis.css";
import Analytics from "@/components/landing/Analytics";
import WhatsAppButton from "@/components/landing/WhatsAppButton";
import { albert } from "@/fonts/albert";
import { site } from "@/seo";
import "./home.css";

export const metadata: Metadata = { metadataBase: new URL(site) };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={albert.variable}>
      <body className="font-sans antialiased">
        {children}
        <WhatsAppButton />
        <Analytics live={process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview"} />
      </body>
    </html>
  );
}
