"use client";

import { useState } from "react";
import { WhatsAppIcon } from "../ui/WhatsApp";
import SmartImage from "../ui/SmartImage";
import { Expand, Gift } from "lucide-react";
import MenuHeading from "./MenuHeading";
import ItemLightbox from "./ItemLightbox";
import { gifting } from "@/data/menu";
import { whatsappLink, messages } from "@/data/site";

export default function MenuGifting() {
  const [lightbox, setLightbox] = useState(null); // index into gifting.items, or null when closed

  return (
    <section id="gifting" className="scroll-mt-24 px-4 pt-14 sm:px-6 sm:pt-20 lg:px-8">
      <div className="mx-auto max-w-[1360px] rounded-[32px] border border-[#f0dcc2] bg-gradient-to-br from-peach to-[#f8e6cf] px-4 py-10 shadow-card sm:px-10 sm:py-14">
        <MenuHeading icon={Gift} before="Healthy Sweet" highlight="Gifting" text={gifting.text} />

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gifting.items.map((it, i) => (
            <article
              key={it.name}
              data-reveal="flip"
              data-tilt
              data-delay={i * 130}
              className="group relative flex flex-col overflow-clip rounded-3xl border border-white bg-white shadow-card transition duration-300 hover:-translate-y-2 hover:shadow-soft motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:last:col-span-2 lg:last:col-span-1"
            >
              <button
                type="button"
                onClick={() => setLightbox(i)}
                aria-label={`View ${it.name} photo`}
                className="flex cursor-zoom-in flex-col text-left"
              >
                <span className="relative m-2 block aspect-[4/3] overflow-clip rounded-2xl bg-[radial-gradient(circle_at_50%_40%,#ffffff_0%,#f2f8ea_55%,#e5f0d6_100%)] sm:m-3">
                  <span className={`absolute ${it.image.cutout ? "inset-4" : "inset-0"}`}>
                    <SmartImage
                      image={it.image}
                      sizes="(max-width: 640px) 90vw, 400px"
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-brand-800 shadow-soft"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </span>
                <h3 className="px-4 pb-4 pt-2 text-center font-heading text-lg font-extrabold leading-snug text-ink">{it.name}</h3>
              </button>
              <a
                href={whatsappLink(messages.item(it.name))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Order ${it.name} on WhatsApp`}
                className="shine group/btn relative z-10 mb-5 inline-flex items-center gap-4 self-center whitespace-nowrap rounded-full bg-gradient-to-r from-brand-700 to-brand-600 py-1.5 pl-7 pr-1.5 text-sm font-extrabold text-white shadow-soft transition hover:brightness-110"
              >
                Order
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand-800 transition group-hover/btn:translate-x-1">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
              </a>
            </article>
          ))}
        </div>
      </div>

      <ItemLightbox items={gifting.items} index={lightbox} onChange={setLightbox} onClose={() => setLightbox(null)} />
    </section>
  );
}
