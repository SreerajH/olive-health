"use client";

import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { telLink, clinic } from "@/lib/clinic";

const links = [
  { href: "#services", label: "Services" },
  { href: "#home-collection", label: "Home collection" },
  { href: "#why", label: "Why Olive" },
  { href: "#accessibility", label: "Accessibility" },
  { href: "#visit", label: "Visit us" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-line bg-bg/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-content items-center justify-between px-5 py-3.5 sm:px-8">
        <a href="#top" aria-label={`${clinic.name}, home`}>
          <Logo />
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-ink/70 transition-colors hover:text-olive"
            >
              {l.label}
            </a>
          ))}
          <a
            href={telLink}
            className="inline-flex items-center gap-2 rounded-full bg-olive px-4 py-2 text-sm font-500 text-bg shadow-soft transition-colors hover:bg-olive-d"
          >
            <Phone className="h-4 w-4" />
            Call now
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-line bg-bg/95 backdrop-blur-md lg:hidden">
          <div className="mx-auto flex max-w-content flex-col gap-1 px-5 py-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2.5 text-ink/80 hover:bg-line/50 hover:text-olive"
              >
                {l.label}
              </a>
            ))}
            <a
              href={telLink}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-olive px-4 py-3 font-500 text-bg"
            >
              <Phone className="h-4 w-4" />
              Call {clinic.phone.display}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
