"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { navigation, searchablePages } from "@/lib/site-navigation";

export default function Header({ theme: _theme }: { theme?: "light" | "dark" }) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  function closeMenus() {
    setOpenGroup(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    closeMenus();
    dialog.current?.close();
  }, [pathname]);

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) closeMenus();
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = searchablePages.filter(({ title, href }) =>
    words.every((word) => (title + " " + href).toLowerCase().includes(word)),
  );
  const actions = (layout: "desktop" | "mobile") => {
    const id = layout + "-login-options";
    return (
      <>
        <Link onClick={closeMenus} href="/contact" className="editorial-button editorial-button--quiet">Contact Sales</Link>
        <div className="editorial-login">
          <button type="button" className="editorial-button" aria-expanded={openGroup === id} aria-controls={id}
            onClick={() => setOpenGroup(openGroup === id ? null : id)}>
            Login <ChevronDown size={13} aria-hidden />
          </button>
          <ul id={id} className="editorial-navigation__dropdown" hidden={openGroup !== id}>
            <li><Link onClick={closeMenus} href="https://freightics.olyxee.com/">Freightics</Link></li>
            <li><Link onClick={closeMenus} href="https://orgni.olyxee.com/">Orgni</Link></li>
            <li><Link onClick={closeMenus} href="/platform/login">Olyxee API Platform</Link></li>
          </ul>
        </div>
      </>
    );
  };

  return (
    <header className="editorial-header" ref={header} onKeyDown={(event) => {
      if (event.key !== "Escape" || dialog.current?.open) return;
      if (openGroup) {
        header.current?.querySelector<HTMLButtonElement>('[aria-controls="' + openGroup + '"]')?.focus();
        setOpenGroup(null);
      } else if (mobileOpen) {
        closeMenus();
        mobileButton.current?.focus();
      }
    }}>
      <div className="editorial-shell editorial-header__row">
        <Link className="editorial-wordmark" aria-label="Olyxee home" href="/" onClick={closeMenus}>
          <Image src="/Logo/Olyxee_Logo_Knockout.png" alt="" width={30} height={30} unoptimized />
          Olyxee
        </Link>
        <nav id="editorial-navigation" className="editorial-navigation" aria-label="Main navigation" data-mobile-open={mobileOpen}>
          <ul className="editorial-navigation__groups">
            {navigation.map(({ label, href, links }) => {
              if (href) return <li key={label}><Link className="editorial-navigation__direct" href={href} onClick={closeMenus}>{label}</Link></li>;
              const id = "site-nav-" + label.toLowerCase();
              return (
                <li key={label}>
                  <button type="button" aria-expanded={openGroup === id} aria-controls={id}
                    onClick={() => setOpenGroup(openGroup === id ? null : id)}>
                    {label} <ChevronDown size={13} aria-hidden />
                  </button>
                  <ul id={id} className="editorial-navigation__dropdown" hidden={openGroup !== id}>
                    {links.map(({ title, href }) => (
                      <li key={href}><Link href={href} onClick={closeMenus}>{title}</Link></li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
          <div className="editorial-navigation__mobile-actions">{actions("mobile")}</div>
        </nav>
        <div className="editorial-header__actions">
          <button ref={searchButton} type="button" className="editorial-icon-button" aria-label="Search" onClick={() => {
            closeMenus();
            setQuery("");
            dialog.current?.showModal();
          }}><Search size={19} aria-hidden /></button>
          <div className="editorial-header__desktop-actions">{actions("desktop")}</div>
          <button ref={mobileButton} type="button" className="editorial-icon-button editorial-header__mobile-toggle"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen}
            aria-controls="editorial-navigation" onClick={() => { setMobileOpen(!mobileOpen); setOpenGroup(null); }}>
            {mobileOpen ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </div>
      <dialog ref={dialog} className="editorial-search" aria-labelledby="editorial-search-heading"
        onClose={() => searchButton.current?.focus()} onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <div className="editorial-search__body">
          <div className="editorial-search__heading">
            <h2 id="editorial-search-heading">Search Olyxee</h2>
            <button type="button" className="editorial-icon-button" aria-label="Close search"
              onClick={() => dialog.current?.close()}><X size={20} aria-hidden /></button>
          </div>
          <input type="search" aria-label="Search pages and articles" placeholder="Search pages and articles" autoFocus
            value={query} onChange={(event) => setQuery(event.target.value)} />
          {words.length > 0 && <div aria-live="polite">
            {results.length ? <ul>{results.map(({ title, href }) => (
              <li key={title}><Link href={href} onClick={() => dialog.current?.close()}>{title}</Link></li>
            ))}</ul> : <p>No results found.</p>}
          </div>}
        </div>
      </dialog>
    </header>
  );
}
