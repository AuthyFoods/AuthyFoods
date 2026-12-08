import { ArrowUpRight } from "lucide-react";
import { SwiggyMark, ZomatoMark } from "./ui/BrandIcons";
import { WhatsAppIcon } from "./ui/WhatsApp";
import { site, whatsappLink, messages } from "@/data/site";

// white tile that fills with the app's brand colour on hover
const apps = [
  {
    name: "Swiggy",
    href: site.swiggyUrl,
    Mark: SwiggyMark,
    tile: "hover:bg-swiggy",
    arrow: "bg-swiggy/10 text-swiggy",
  },
  {
    name: "Zomato",
    href: site.zomatoUrl,
    Mark: ZomatoMark,
    tile: "hover:bg-zomato",
    arrow: "bg-zomato/10 text-zomato",
  },
];

export default function OrderBar() {
  return (
    <section className="px-4 pt-12 sm:pt-16 sm:px-6 lg:px-8">
      <div data-reveal="zoom" className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[32px] border border-brand-200 bg-gradient-to-br from-brand-50 via-brand-100 to-brand-50 px-6 py-9 shadow-soft sm:px-10">
        {/* soft glows */}
        <span aria-hidden="true" className="absolute -left-16 -top-24 h-64 w-64 rounded-full bg-white/80 blur-3xl" />
        <span aria-hidden="true" className="absolute -bottom-28 right-10 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl" />

        <div className="relative flex flex-col items-center gap-7 xl:flex-row xl:justify-between">
          <div className="text-center xl:text-left">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">Hungry right now?</p>
            <p className="mt-1 font-heading text-3xl font-extrabold text-brand-900">Order Now On</p>
          </div>

          <div className="grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto sm:gap-4">
            {apps.map(({ name, href, Mark, tile, arrow }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Order on ${name}`}
                className={`group flex h-16 w-full items-center justify-center rounded-2xl bg-white sm:h-[76px] sm:justify-between sm:gap-6 sm:pl-6 sm:pr-4 shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-soft motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-[250px] ${tile}`}
              >
                <Mark className="text-lg sm:text-2xl transition-colors duration-300 group-hover:text-white!" />
                <span
                  className={`hidden h-10 w-10 items-center justify-center rounded-full transition duration-300 sm:flex group-hover:rotate-45 group-hover:bg-white ${arrow}`}
                >
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>

          <a
            href={whatsappLink(messages.order)}
            target="_blank"
            rel="noopener noreferrer"
            className="shine group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-brand-700 to-brand-600 py-2 pl-7 pr-2 text-sm font-extrabold text-white shadow-soft transition hover:brightness-110"
          >
            Order on WhatsApp
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-800 transition group-hover:translate-x-1">
              <WhatsAppIcon className="h-6 w-6" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
