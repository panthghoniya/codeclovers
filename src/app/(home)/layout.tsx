import type { Metadata } from "next";
import "lenis/dist/lenis.css";
import Analytics from "@/components/landing/Analytics";
import Intro from "@/components/landing/Intro";
import WhatsAppButton from "@/components/landing/WhatsAppButton";
import { albert } from "@/fonts/albert";
import { googleVerification, site } from "@/seo";
import "./home.css";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  applicationName: "Code Clover",
  verification: { google: googleVerification || undefined },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={albert.variable} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Intro />
        {children}
        <WhatsAppButton />
        <Analytics live={process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview"} />
      </body>
    </html>
  );
}
