import type { Metadata } from "next";
import About from "@/views/About";

export const metadata: Metadata = {
  title: "About | Code Clover",
  description: "Meet the team behind Code Clover and see how we work.",
};

export default function Page() {
  return <About />;
}
