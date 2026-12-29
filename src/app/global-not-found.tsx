import type { Metadata } from "next";
import { Header } from "@/components/landing/shared";
import { PillButton } from "@/components/landing/ui";
import { albert } from "@/fonts/albert";
import "./(home)/home.css";

export const metadata: Metadata = { title: "Page not found | Code Clover", robots: { index: false } };

export default function NotFound() {
  return (
    <html lang="en" className={albert.variable}>
      <body className="font-sans antialiased">
        <Header pills />
        <main className="flex min-h-svh flex-col items-center justify-center bg-leaf px-5 text-center">
          <h1 className="display">Page <span className="block">not found</span></h1>
          <p className="mt-6 max-w-[25rem] text-base font-medium lg:text-[1.25rem]">The link may be old, or the address may have a typing mistake.</p>
          <div className="mt-10"><PillButton label="Go to Home" href="/" /></div>
        </main>
      </body>
    </html>
  );
}
