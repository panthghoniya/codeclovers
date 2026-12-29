import type { Metadata } from "next";
import Services from "@/views/Services";

export const metadata: Metadata = {
  title: "Services | Code Clover",
  description: "Website development, Shopify stores, front-end, back-end, and SEO services from Code Clover.",
};

export default function Page() {
  return <Services />;
}
