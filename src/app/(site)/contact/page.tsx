import type { Metadata } from "next";
import Contact from "@/views/Contact";

export const metadata: Metadata = {
  title: "Contact | Code Clover",
  description: "Tell Code Clover about your project by WhatsApp or email.",
};

export default function Page() {
  return <Contact />;
}
