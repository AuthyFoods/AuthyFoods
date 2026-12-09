import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SmartImage from "./ui/SmartImage";
import SectionTitle from "./ui/SectionTitle";
import { images } from "@/data/images";
import { WhatsAppIcon } from "./ui/WhatsApp";
import { whatsappLink, messages } from "@/data/site";

const items = [
  { name: "Mixberry Oatmeal", image: { src: "/images/menu/mixberry-oatmeal.webp", alt: "Mixberry oatmeal bowl", original: true } },
  { name: "Mixberry Smoothie", image: { src: "/images/menu/mixberry-smoothie-jar.webp", alt: "Mixberry smoothie", original: true } },
  { name: "Avocado Salad", image: { src: "/images/menu/avocado-salad.webp", alt: "Avocado salad", original: true } },
  { name: "Chocolate Coated Protein Bar", image: images.popularBar },
];

export default function PopularOptions() {
  return (
    <section id="popular" className="scroll-mt-20 px-4 pt-14 sm:pt-20 sm:px-6 lg:px-8">
      <SectionTitle before="Our" highlight="Popular" after="Options" />

      <div className="-mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-auto sm:mt-12 sm:grid sm:max-w-[1360px] sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:py-0 lg:grid-cols-4">
        {items.map((it, i) => (
          <article
            data-reveal="flip"
            data-tilt
            data-delay={i * 130}
            key={it.name}
            className="group relative flex w-[72%] shrink-0 snap-start flex-col overflow-clip sm:w-auto rounded-3xl border border-brand-100 bg-white shadow-card transition duration-300 hover:-translate-y-2 hover:shadow-soft motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <div className="relative m-2 aspect-square overflow-clip rounded-2xl bg-[radial-gradient(circle_at_50%_40%,#ffffff_0%,#f2f8ea_55%,#e5f0d6_100%)] sm:m-3">
              <div className={`absolute ${it.image.cutout ? "scroll-spin inset-3 sm:inset-5" : "inset-0"}`}>
                <SmartImage
                  image={it.image}
                  sizes="(max-width: 1024px) 50vw, 300px"
                  className="transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </div>
            <h3 className="flex flex-1 items-center justify-center px-3 pb-3 pt-2 text-center font-heading text-base font-extrabold leading-snug text-ink lg:text-lg">
              {it.name}
            </h3>
            <a
              href={whatsappLink(messages.item(it.name))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Order ${it.name} on WhatsApp`}
              className="shine group/btn relative z-10 mb-4 inline-flex items-center gap-4 self-center whitespace-nowrap rounded-full bg-gradient-to-r from-brand-700 to-brand-600 py-1.5 pl-7 pr-1.5 text-sm font-extrabold text-white shadow-soft transition hover:brightness-110"
            >
              Order
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand-800 transition group-hover/btn:translate-x-1">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
            </a>
          </article>
        ))}
      </div>

      <div data-reveal="up" className="mt-8 text-center sm:mt-10">
        <Link
          href="/menu"
          className="shine group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-brand-700 to-brand-600 py-2 pl-7 pr-2 text-sm font-extrabold text-white shadow-soft transition hover:brightness-110"
        >
          View Full Menu
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-800 transition group-hover:translate-x-1">
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </section>
  );
}
