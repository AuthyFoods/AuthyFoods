import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { WhatsAppIcon } from "./ui/WhatsApp";
import { whatsappLink, messages } from "@/data/site";
import SmartImage from "./ui/SmartImage";
import SectionTitle from "./ui/SectionTitle";
import { images } from "@/data/images";
import { dailyMeals, gifting } from "@/data/menu";

const cards = [
  {
    title: "Daily Meals",
    text: "Nutrient-rich, fresh and energizing meals for your everyday wellness.",
    items: dailyMeals.groups.map((g) => g.title),
    image: images.dailyMeals,
    bg: "bg-gradient-to-br from-brand-50 to-brand-100/70",
    border: "border-brand-200/70",
  },
  {
    title: "Healthy Sweet Gifting",
    text: "Perfect for guilt-free, healthy and premium gifting.",
    items: gifting.items.map((it) => it.name),
    image: images.gifting,
    bg: "bg-gradient-to-br from-peach to-[#f8e6cf]",
    border: "border-[#f0dcc2]",
  },
];

export default function Selections() {
  return (
    <section id="menu" className="scroll-mt-20 px-4 pt-10 sm:pt-16 sm:px-6 lg:px-8">
      <SectionTitle before="Explore Our" highlight="Healthy" after="Selections" divider />

      <div className="mx-auto mt-10 grid max-w-[1360px] gap-6 lg:grid-cols-2">
        {cards.map((c, i) => (
          <article
            data-reveal={i === 0 ? "left" : "right"}
            data-tilt
            key={c.title}
            className={`group relative overflow-clip rounded-3xl border ${c.border} ${c.bg} p-6 shadow-card transition duration-300 hover:shadow-soft sm:p-8`}
          >
            <div className="relative grid h-full gap-4 sm:grid-cols-[1fr_1.05fr]">
              <div>
                <h3 className="font-heading text-2xl font-extrabold text-brand-800 sm:text-3xl">{c.title}</h3>
                <p className="mt-3 text-sm text-muted">{c.text}</p>
                <ul className="mt-5 space-y-3">
                  {c.items.map((it, n) => (
                    <li data-reveal="left" data-delay={n * 110} key={it} className="flex items-start gap-2.5 text-sm text-ink/90">
                      <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 fill-brand-700 text-white" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>

              {/* big cut-out photo on the right, below the list on phones */}
              <div data-fly-to={i === 0 ? "" : undefined} className={`${i === 0 ? "" : "scroll-zoom "}relative aspect-[4/3] sm:-mb-4 sm:-mr-4 sm:aspect-auto sm:min-h-[372px]`}>
                <SmartImage
                  image={c.image}
                  sizes="(max-width: 640px) 90vw, 360px"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            <a
              href={whatsappLink(messages.item(c.title))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Order ${c.title} on WhatsApp`}
              className="absolute bottom-5 right-5 z-10 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-[#25d366] text-white shadow-soft transition hover:scale-110"
            >
              <WhatsAppIcon className="h-6 w-6" />
            </a>
          </article>
        ))}
      </div>

      <div data-reveal="up" className="mt-10 text-center">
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
