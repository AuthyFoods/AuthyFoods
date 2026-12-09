"use client";

import { useState } from "react";
import { Expand, LayoutGrid, UtensilsCrossed } from "lucide-react";
import { WhatsAppIcon } from "../ui/WhatsApp";
import SmartImage from "../ui/SmartImage";
import MenuHeading from "./MenuHeading";
import ItemLightbox from "./ItemLightbox";
import { dailyMeals, itemImage, itemImageLarge } from "@/data/menu";
import { whatsappLink, messages } from "@/data/site";

const activeTab = "bg-gradient-to-r from-brand-700 to-brand-600 text-white shadow-soft";
const idleTab =
  "bg-white text-ink shadow-card ring-1 ring-brand-100 sm:bg-transparent sm:shadow-none sm:ring-0 sm:hover:bg-brand-50";

// round picture: cut-outs sit inside a soft circle, photos fill it
function Round({ image, className }) {
  return (
    <span
      className={`relative shrink-0 overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_40%,#ffffff_0%,#f2f8ea_55%,#e5f0d6_100%)] ${className}`}
    >
      <span className={`absolute ${image.cutout ? "inset-1.5" : "inset-0"}`}>
        <SmartImage image={image} sizes="96px" />
      </span>
    </span>
  );
}

export default function MenuDaily() {
  const [active, setActive] = useState("all"); // "all" or the number of one category
  const [lightbox, setLightbox] = useState(null); // index into `visible`, or null when closed

  // items shown under the current tab, in on-screen order (the lightbox steps through these)
  const visible = (active === "all" ? dailyMeals.groups : [dailyMeals.groups[active]]).flatMap((g) =>
    g.sections.flatMap((s) => s.items.map((name) => ({ name, image: itemImageLarge(name) })))
  );

  return (
    <section id="daily-meals" className="scroll-mt-24 px-4 pt-6 sm:px-6 sm:pt-10 lg:px-8">
      <MenuHeading icon={UtensilsCrossed} before="Daily" highlight="Meals" text={dailyMeals.text} />

      {/* category tabs */}
      <div
        role="tablist"
        aria-label="Daily meals categories"
        className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-3 sm:flex sm:w-fit sm:max-w-full sm:gap-2 sm:overflow-x-auto sm:rounded-full sm:bg-white sm:p-2 sm:shadow-card sm:ring-1 sm:ring-brand-100 sm:[scrollbar-width:none] sm:[&::-webkit-scrollbar]:hidden"
      >
        <button
          type="button"
          role="tab"
          id="tab-all"
          aria-selected={active === "all"}
          onClick={() => setActive("all")}
          className={`col-span-2 flex items-center justify-center gap-3 rounded-2xl p-3 text-sm font-extrabold leading-tight transition sm:col-span-1 sm:shrink-0 sm:gap-2.5 sm:rounded-full sm:py-1.5 sm:pl-1.5 sm:pr-5 ${
            active === "all" ? activeTab : idleTab
          }`}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 ring-2 ring-white">
            <LayoutGrid className="h-5 w-5" aria-hidden="true" />
          </span>
          All
        </button>
        {dailyMeals.groups.map((group, i) => (
          <button
            key={group.title}
            type="button"
            role="tab"
            id={`tab-${i}`}
            aria-selected={active === i}
            aria-controls={`panel-${i}`}
            onClick={() => setActive(i)}
            className={`flex flex-col items-center gap-2 rounded-2xl p-3 text-center text-sm font-extrabold leading-tight transition sm:shrink-0 sm:flex-row sm:gap-2.5 sm:rounded-full sm:py-1.5 sm:pl-1.5 sm:pr-5 sm:text-left ${
              active === i ? activeTab : idleTab
            }`}
          >
            <Round image={group.image} className="h-14 w-14 ring-2 ring-white sm:h-10 sm:w-10" />
            {group.title}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-10 max-w-[1360px]">
        {dailyMeals.groups.map((group, i) => {
          const count = group.sections.reduce((n, s) => n + s.items.length, 0);
          return (
            <div
              key={group.title}
              role="tabpanel"
              id={`panel-${i}`}
              aria-labelledby={`tab-${i}`}
              hidden={active !== "all" && active !== i}
              className={`anim-rise ${active === "all" && i > 0 ? "mt-14" : ""}`}
            >
              <div className="flex items-center justify-center gap-4 text-left">
                <Round image={group.image} className="h-16 w-16 border-4 border-white shadow-soft sm:h-20 sm:w-20" />
                <div>
                  <h3 className="font-heading text-2xl font-extrabold text-brand-800 sm:text-3xl">{group.title}</h3>
                  <p className="mt-0.5 text-sm font-bold text-muted">{count} items · tap one to order on WhatsApp</p>
                </div>
              </div>

              {group.sections.map((section) => (
                <div key={section.label} className="mt-9">
                  <h4 className="flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.18em] text-brand-700">
                    {section.label}
                    <span aria-hidden="true" className="h-px flex-1 bg-brand-200" />
                  </h4>
                  <ul className="mt-5 flex flex-wrap justify-center gap-3 sm:gap-5">
                    {section.items.map((name) => (
                      <li key={name} className="flex w-[calc(50%-0.375rem)] sm:w-[calc(50%-0.625rem)] md:w-[calc(33.333%-0.834rem)] lg:w-[calc(25%-0.938rem)] xl:w-[calc(20%-1rem)]">
                        <div className="group/item flex w-full flex-col rounded-3xl bg-white p-2 shadow-card ring-1 ring-brand-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-soft motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                          <button
                            type="button"
                            onClick={() => setLightbox(visible.findIndex((v) => v.name === name))}
                            aria-label={`View ${name} photo`}
                            className="flex flex-1 cursor-zoom-in flex-col rounded-2xl text-left"
                          >
                            <span className="relative block aspect-square w-full overflow-hidden rounded-2xl bg-brand-50">
                              <SmartImage
                                image={itemImage(name)}
                                sizes="(max-width: 640px) 45vw, 260px"
                                className="transition-transform duration-500 group-hover/item:scale-110"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-brand-800 shadow-soft"
                              >
                                <Expand className="h-3.5 w-3.5" />
                              </span>
                            </span>
                            <span className="flex flex-1 items-center justify-center px-1 pb-3 pt-3 text-center text-sm font-extrabold leading-snug text-ink sm:text-base">
                              {name}
                            </span>
                          </button>
                          <a
                            href={whatsappLink(messages.item(name))}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Order ${name} on WhatsApp`}
                            className="mx-auto mb-1.5 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-brand-700 to-brand-600 py-1 pl-5 pr-1 text-xs font-extrabold text-white shadow-soft transition hover:brightness-110"
                          >
                            Order
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-brand-800">
                              <WhatsAppIcon className="h-4 w-4" />
                            </span>
                          </a>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      <ItemLightbox items={visible} index={lightbox} onChange={setLightbox} onClose={() => setLightbox(null)} />
    </section>
  );
}
