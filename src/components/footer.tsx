"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import NewsletterSignup from "./newsletter-signup";
import { navigation } from "@/lib/site-navigation";

const columns = [
  ...navigation.filter(({ label, links }) => label !== "Business" && links.length > 0),
  { label: "Products", links: [
    { title: "Freightics", href: "https://freightics.olyxee.com/" },
    { title: "Orgni", href: "https://orgni.olyxee.com/" },
  ] },
  { label: "Resources and policies", links: [
    { title: "Support", href: "/support" },
    { title: "Privacy policy", href: "/privacy" },
    { title: "Terms of service", href: "/terms" },
    { title: "Security", href: "/security" },
    { title: "Compliance", href: "/compliance" },
    { title: "Cookie policy", href: "/cookie-policy" },
  ] },
];

const socials = [
  ["X", "https://twitter.com/Olyxee"],
  ["YouTube", "https://www.youtube.com/@Olyxee"],
  ["LinkedIn", "https://www.linkedin.com/company/olyxee"],
  ["Instagram", "https://www.instagram.com/olyxee"],
  ["Facebook", "https://www.facebook.com/olyxee"],
  ["Hugging Face", "https://huggingface.co/Olyxee"],
] as const;

export default function Footer({ variant = "light" }: { variant?: "light" | "dark" }) {
  const options = useRef<HTMLDialogElement>(null);
  const footerButton = useRef<HTMLButtonElement>(null);
  const [preference, setPreference] = useState("");
  const isLight = variant === "light";
  const muted = isLight ? "text-neutral-600" : "text-neutral-400";
  const divider = isLight ? "border-neutral-200" : "border-neutral-800";

  function openPreferences() {
    try {
      setPreference(localStorage.getItem("cookie-consent") ?? "");
    } catch {
      setPreference("");
    }
    options.current?.showModal();
  }

  function savePreference(choice: "accepted" | "declined") {
    try {
      localStorage.setItem("cookie-consent", choice);
      window.dispatchEvent(new Event("olyxee-cookie-preference"));
    } finally {
      options.current?.close();
    }
  }

  return (
    <footer aria-label="Site footer" className={isLight ? "bg-white text-neutral-950" : "bg-neutral-950 text-white"}>
      <div className="editorial-shell pt-12 sm:pt-16">
        <div className="mb-9 grid gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-base font-medium">
              <Image src="/Logo/Olyxee_Logo_Knockout.png" alt="" width={28} height={28} unoptimized />
              Olyxee
            </Link>
            <p className={`mt-3 max-w-xs text-sm ${muted}`}>Research and Infrastructure for the Future of Intelligent Computing</p>
          </div>
          <NewsletterSignup dark={!isLight} />
        </div>

        <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-5 gap-y-8 pb-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">
          {columns.map(({ label, links }) => (
            <div key={label} className="min-w-0">
              <h2 className={`mb-4 text-sm font-medium ${muted}`}>{label}</h2>
              <ul className="space-y-2.5">
                {links.map(({ title, href }) => (
                  <li key={href}><Link className="text-sm leading-relaxed hover:opacity-70" href={href}>{title}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className={`flex flex-col gap-5 border-t py-6 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between ${divider}`}>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className={muted} suppressHydrationWarning>© {new Date().getFullYear()} Olyxee</span>
            <button ref={footerButton} type="button" onClick={openPreferences}>Cookie preferences</button>
            <span className={muted} lang="en">English</span>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Social media">
            {socials.map(([title, href]) => (
              <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{title}</a></li>
            ))}
          </ul>
        </div>
      </div>

      <dialog ref={options} className="editorial-search" aria-labelledby="footer-cookie-heading"
        onClose={() => footerButton.current?.focus()}>
        <div className="editorial-search__body">
          <div className="editorial-search__heading">
            <h2 id="footer-cookie-heading">Cookie preferences</h2>
            <button type="button" onClick={() => options.current?.close()}>Close</button>
          </div>
          <p className="text-sm text-neutral-600">
            {preference ? `Optional cookies are currently ${preference === "accepted" ? "allowed" : "declined"}.` : "Choose whether to allow optional cookies."}
          </p>
          <div className="mt-4 flex flex-wrap justify-end gap-2">
            <button type="button" className="editorial-button editorial-button--quiet" onClick={() => savePreference("declined")}>Decline</button>
            <button type="button" className="editorial-button" onClick={() => savePreference("accepted")}>Accept</button>
          </div>
        </div>
      </dialog>
    </footer>
  );
}
