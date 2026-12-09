"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { X, Home, UtensilsCrossed, CalendarCheck, Info, Phone, Mail, ChevronRight } from "lucide-react";
import Logo from "./Logo";
import { InstagramIcon, SwiggyMark, ZomatoMark } from "./BrandIcons";
import { WhatsAppIcon } from "./WhatsApp";
import { navLinks, site, whatsappLink, messages } from "@/data/site";

const icons = {
  "/#home": Home,
  "/menu": UtensilsCrossed,
  "/#subscription": CalendarCheck,
  "/#about": Info,
  "/#contact": Phone,
};

const socials = [
  { label: "Call us", href: `tel:+91${site.phone}`, icon: Phone, color: "bg-[#25d366]" },
  { label: "Email us", href: `mailto:${site.email}`, icon: Mail, color: "bg-[#0078d4]" },
  {
    label: "Instagram",
    href: site.instagramUrl,
    icon: InstagramIcon,
    external: true,
    color: "bg-[radial-gradient(circle_at_30%_107%,#fdf497_5%,#fd5949_45%,#d6249f_62%,#285aeb_92%)]",
  },
];

// Slide-in menu for phones and tablets
export default function Sidebar({ open, active, onSelect, onClose }) {
  const closeButton = useRef(null);

  // while open: lock the page behind, close on Escape or when the screen gets wide
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement;
    const wide = window.matchMedia("(min-width: 1024px)");
    const onKey = (e) => e.key === "Escape" && onClose();
    const onWide = () => wide.matches && onClose();

    document.body.style.overflow = "hidden";
    closeButton.current?.focus({ preventScroll: true });
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      previousFocus?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  return (
    <div className={`fixed inset-0 z-[70] lg:hidden ${open ? "" : "pointer-events-none"}`} inert={!open}>
      {/* dimmed page behind; tap to close */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`absolute inset-0 bg-brand-950/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`absolute right-0 top-0 flex h-dvh w-[84%] max-w-[360px] flex-col overflow-y-auto rounded-l-[32px] bg-cream shadow-2xl transition-[translate,visibility] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div className="relative flex items-center justify-between gap-3 overflow-hidden rounded-tl-[32px] bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 px-5 py-6">
          <span aria-hidden="true" className="absolute -right-10 -top-14 h-40 w-40 rounded-full bg-brand-400/30 blur-2xl" />
          <div className="relative min-w-0" onClick={onClose}>
            <Logo light />
          </div>
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition hover:rotate-90 hover:bg-white/25"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <ul className="space-y-2 px-4 py-5">
          {navLinks.map((l, i) => {
            const Icon = icons[l.href] ?? ChevronRight;
            const current = active === l.href;
            return (
              <li
                key={l.href}
                // links glide in one after another
                style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
                className={`transition duration-500 motion-reduce:transition-none ${
                  open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
                }`}
              >
                <Link
                  href={l.href}
                  onClick={() => onSelect(l.href)}
                  aria-current={current ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-2xl p-2 pr-4 text-base font-bold transition ${
                    current
                      ? "bg-gradient-to-r from-brand-800 to-brand-600 text-white shadow-soft"
                      : "bg-white text-ink ring-1 ring-brand-100 active:bg-brand-50"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      current ? "bg-white/20" : "bg-brand-50 text-brand-700"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="flex-1">{l.label}</span>
                  <ChevronRight className="h-5 w-5 opacity-60" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-auto space-y-4 border-t border-brand-100 px-4 py-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Order now on</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { name: "Swiggy", href: site.swiggyUrl, Mark: SwiggyMark },
              { name: "Zomato", href: site.zomatoUrl, Mark: ZomatoMark },
            ].map(({ name, href, Mark }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Order on ${name}`}
                className="flex h-14 items-center justify-center rounded-2xl bg-white shadow-card ring-1 ring-brand-100"
              >
                <Mark className="text-lg" />
              </a>
            ))}
          </div>

          <a
            href={whatsappLink(messages.order)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="shine flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-800 to-brand-600 py-3 text-sm font-extrabold text-white shadow-soft"
          >
            <WhatsAppIcon className="h-5 w-5" /> Order on WhatsApp
          </a>

          <div className="flex justify-center gap-4 pt-1">
            {socials.map(({ label, href, icon: Icon, external, color }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`flex h-11 w-11 items-center justify-center rounded-full text-white shadow-md ${color}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
