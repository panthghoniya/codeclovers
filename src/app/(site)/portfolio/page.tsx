import type { Metadata } from "next";
import Portfolio from "@/views/Portfolio";

export const metadata: Metadata = {
  title: "Portfolio | Code Clover",
  description: "Websites and online stores built by Code Clover.",
};

export default function Page() {
  return <Portfolio />;
}
