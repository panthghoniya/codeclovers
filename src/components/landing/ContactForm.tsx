"use client";

import { useState, type FormEvent } from "react";
import { contact } from "@/pages-content";

const field = "mt-2 w-full rounded-2xl border border-transparent bg-paper px-5 py-4 text-base font-medium placeholder:text-ink/50 focus:border-ink focus:outline-none lg:text-[1.1rem]";
const label = "text-base font-medium lg:text-[1.1rem]";

/** Opens WhatsApp or the visitor's email app with the message filled in. The visitor presses send there. */
export default function ContactForm() {
  const [sent, setSent] = useState<{ via: "whatsapp" | "email"; href: string } | null>(null);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email" ? "email" : "whatsapp";
    const lines = [["Name", get("name")], ["Email", get("email")], ["Phone", get("phone")], ["Interested in", get("interest")]].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
    const body = `${lines.join("\n")}\n\n${get("message")}`;
    if (via === "email") {
      const href = `mailto:${contact.email}?subject=${encodeURIComponent(`Website inquiry from ${get("name")}`)}&body=${encodeURIComponent(body)}`;
      window.location.href = href;
      setSent({ via, href });
    } else {
      const href = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`Hi Code Clover, I have a new inquiry.\n\n${body}`)}`;
      window.open(href, "_blank", "noopener");
      setSent({ via, href });
    }
  };

  return (
    <form onSubmit={submit} className="rounded-[2rem] bg-white p-6 sm:p-9 lg:rounded-[3rem] lg:p-[3rem]">
      <div className="grid gap-5 sm:grid-cols-2 lg:gap-[1.5rem]">
        <label className={label}>Name<input name="name" required autoComplete="name" className={field} /></label>
        <label className={label}>Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
        <label className={`${label} sm:col-span-2`}>Phone (optional)<input name="phone" type="tel" autoComplete="tel" className={field} /></label>
      </div>
      <fieldset className="mt-6 lg:mt-[1.8rem]">
        <legend className={label}>What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {contact.interests.map((o, i) => (
            <label key={o} className="cursor-pointer rounded-full bg-paper px-5 py-3 text-base font-medium transition-colors duration-200 hover:bg-mint has-checked:bg-leaf has-focus-visible:outline-2 has-focus-visible:outline-offset-2">
              <input type="radio" name="interest" value={o} defaultChecked={!i} className="sr-only" />{o}
            </label>
          ))}
        </div>
      </fieldset>
      <label className={`${label} mt-6 block lg:mt-[1.8rem]`}>Your project<textarea name="message" required rows={4} placeholder="What do you sell, and what should the site do?" className={`${field} resize-y`} /></label>
      <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-[1.8rem]">
        <button type="submit" value="whatsapp" className="h-14 cursor-pointer rounded-full bg-ink px-8 text-base font-medium text-white transition-colors duration-300 hover:bg-leaf hover:text-ink lg:h-16 lg:text-[1.15rem]">Send on WhatsApp</button>
        <button type="submit" value="email" className="h-14 cursor-pointer rounded-full bg-paper px-8 text-base font-medium transition-colors duration-300 hover:bg-mint lg:h-16 lg:text-[1.15rem]">Send by email</button>
      </div>
      <p role="status" className="mt-5 text-base leading-normal font-medium empty:hidden">
        {sent && <>
          Your message is ready in {sent.via === "email" ? "your email app" : "WhatsApp"}. Press send there to deliver it.{" "}
          <a href={sent.href} target={sent.via === "whatsapp" ? "_blank" : undefined} rel="noopener noreferrer" className="underline underline-offset-4">Nothing opened? Try again</a>
        </>}
      </p>
    </form>
  );
}
