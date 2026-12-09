"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag } from "lucide-react";
import Logo from "./ui/Logo";
import Sidebar from "./ui/Sidebar";
import { navLinks, whatsappLink, messages } from "@/data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [picked, setPicked] = useState(null);
  const active = picked ?? (pathname === "/menu" ? "/menu" : "/#home");
  const close = useCallback(() => setOpen(false), []);
  const select = useCallback((href) => {
    setPicked(href);
    setOpen(false);
  }, []);

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-brand-100/60 bg-cream/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1360px] items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        <ul className="hidden items-center gap-1 rounded-full lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setPicked(l.href)}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors xl:px-4 ${
                  active === l.href
                    ? "bg-brand-700 text-white shadow-sm"
                    : "text-ink/80 hover:bg-brand-50 hover:text-brand-700"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink(messages.order)}
            target="_blank"
            rel="noopener noreferrer"
            className="shine hidden items-center gap-2 rounded-full bg-gradient-to-r from-brand-700 to-brand-600 px-6 py-2.5 text-sm font-extrabold text-white shadow-soft transition hover:brightness-110 sm:inline-flex"
          >
            <ShoppingBag className="h-4 w-4" /> Order Now
          </a>
          <a
            href={whatsappLink(messages.order)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Order now"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-soft sm:hidden"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-brand-800 hover:bg-brand-50 lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu className="h-7 w-7" aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>

      {/* outside the header: its blur effect would trap a fixed panel inside it */}
      <Sidebar open={open} active={active} onSelect={select} onClose={close} />
    </>
  );
}
