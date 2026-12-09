"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SmartImage from "../ui/SmartImage";
import { WhatsAppIcon } from "../ui/WhatsApp";
import { whatsappLink, messages } from "@/data/site";

// Full-size view of a menu item. items: [{ name, image }], index: which one is open (null = closed).
export default function ItemLightbox({ items, index, onChange, onClose }) {
  const closeButton = useRef(null);
  const open = index !== null && index !== undefined && Boolean(items[index]);
  const count = items.length;

  // while open: lock the page behind, focus the close button, give focus back afterwards
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = "";
      previous?.focus?.({ preventScroll: true });
    };
  }, [open]);

  // keyboard: Escape closes, arrows move between items
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onChange((index - 1 + count) % count);
      else if (e.key === "ArrowRight") onChange((index + 1) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, count, onChange, onClose]);

  if (!open) return null;
  const item = items[index];
  const arrow =
    "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-800 shadow-soft transition hover:bg-white hover:scale-110";

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={item.name}>
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-brand-950/70 backdrop-blur-sm" />

      <div className="anim-pop relative z-10 w-[min(92vw,560px)] rounded-[28px] bg-white p-3 shadow-2xl">
        <div
          className="relative mx-auto aspect-square overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_50%_40%,#ffffff_0%,#f2f8ea_55%,#e5f0d6_100%)]"
          style={{ width: "min(100%, calc(100dvh - 15rem))" }}
        >
          <div key={item.image.src} className={`absolute ${item.image.cutout ? "inset-6" : "inset-0"}`}>
            <SmartImage image={item.image} sizes="560px" />
          </div>
          {count > 1 && (
            <>
              <button type="button" aria-label="Previous item" onClick={() => onChange((index - 1 + count) % count)} className={`${arrow} left-3`}>
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next item" onClick={() => onChange((index + 1) % count)} className={`${arrow} right-3`}>
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-1 pt-4">
          <h3 className="font-heading text-xl font-extrabold text-ink sm:text-2xl">{item.name}</h3>
          <a
            href={whatsappLink(messages.item(item.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="shine group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-brand-700 to-brand-600 py-1.5 pl-6 pr-1.5 text-sm font-extrabold text-white shadow-soft transition hover:brightness-110"
          >
            Order on WhatsApp
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand-800 transition group-hover:translate-x-1">
              <WhatsAppIcon className="h-5 w-5" />
            </span>
          </a>
        </div>

        <button
          ref={closeButton}
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute -right-2 -top-2 flex h-10 w-10 items-center justify-center rounded-full bg-brand-800 text-white shadow-soft ring-4 ring-white transition hover:rotate-90"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
