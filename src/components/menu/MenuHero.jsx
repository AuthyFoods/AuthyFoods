import Link from "next/link";
import { ChevronRight, CandyOff, Gem, Gift, Leaf, Salad } from "lucide-react";
import { WhatsAppIcon } from "../ui/WhatsApp";
import SmartImage from "../ui/SmartImage";
import { SingleLeaf } from "../ui/Decor";
import { images } from "@/data/images";
import { whatsappLink, messages } from "@/data/site";

const badges = [
  { icon: Leaf, label: "Healthy" },
  { icon: CandyOff, label: "Sugar Free" },
  { icon: Gem, label: "Pure Superfood" },
];

const jumps = [
  { href: "#daily-meals", label: "Daily Meals", icon: Salad },
  { href: "#gifting", label: "Healthy Sweet Gifting", icon: Gift },
];

const circle =
  "absolute inset-0 overflow-hidden rounded-full border-[6px] border-white bg-white shadow-[0_18px_40px_-12px_rgb(31_59_18/0.35)] sm:border-8";

export default function MenuHero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_25%_20%,#ffffff_0%,#fbfaf4_50%,#f0f6e6_100%)] px-4 pb-28 pt-8 sm:px-6 sm:pb-36 sm:pt-12 lg:px-8">
      <div className="relative mx-auto grid max-w-[1360px] items-center gap-10 lg:grid-cols-[1fr_1fr]">
        <div className="text-center lg:text-left">
          <nav
            aria-label="Breadcrumb"
            className="anim-rise inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-5 py-2 text-sm font-bold text-muted shadow-card"
          >
            <Link href="/" className="transition hover:text-brand-700">Home</Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span aria-current="page" className="text-brand-700">Our Menu</span>
          </nav>

          <p className="anim-rise [--delay:0.05s] mt-6 flex items-center justify-center gap-4 text-xs font-extrabold uppercase tracking-[0.28em] text-brand-900 lg:justify-start">
            <span>
              Avocado <span className="mx-1.5">•</span> Kiwi <span className="mx-1.5">•</span> Berries{" "}
              <span className="mx-1.5">•</span> Superfoods
            </span>
            <span aria-hidden="true" className="hidden h-px w-16 bg-brand-400 sm:block" />
          </p>

          <h1 className="anim-rise [--delay:0.1s] mt-4 font-heading text-6xl font-extrabold leading-none text-ink sm:text-7xl lg:text-[5.5rem]">
            Our{" "}
            <span className="text-shimmer relative inline-block text-brand-600">
              Menu
              <SingleLeaf className="absolute -right-4 -top-5 h-8 w-8 rotate-12 text-brand-500 sm:-right-12 sm:-top-4 sm:h-12 sm:w-12" />
            </span>
          </h1>

          <p className="anim-rise [--delay:0.2s] mx-auto mt-6 max-w-md text-base text-muted sm:text-lg lg:mx-0">
            Zero sugar, pure superfoods. Tap any item to order it on WhatsApp and fuel your day the healthy way.
          </p>

          <ul className="anim-rise [--delay:0.3s] mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            {badges.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2.5 rounded-full border border-brand-100 bg-white px-5 py-2.5 text-sm font-extrabold text-ink shadow-card"
              >
                <Icon className="h-5 w-5 text-brand-600" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>

          <div className="anim-rise [--delay:0.4s] mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a
              href={whatsappLink(messages.order)}
              target="_blank"
              rel="noopener noreferrer"
              className="shine group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-brand-700 to-brand-600 px-7 py-4 text-base font-extrabold text-white shadow-soft transition hover:brightness-110"
            >
              <WhatsAppIcon className="h-6 w-6" />
              Order on WhatsApp
              <ChevronRight className="h-5 w-5 transition group-hover:translate-x-1" aria-hidden="true" />
            </a>
            {jumps.map(({ href, label, icon: Icon }) => (
              <a
                key={href}
                href={href}
                className="inline-flex items-center gap-2.5 rounded-full border-2 border-brand-700 bg-white/60 px-6 py-3.5 text-sm font-extrabold text-brand-800 transition hover:bg-brand-700 hover:text-white"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* three round photos on a soft green shape, with little ingredients around them */}
        <div className="relative mx-auto aspect-[1/0.95] w-full max-w-[640px]">
          <span
            aria-hidden="true"
            className="absolute right-[2%] top-[6%] h-[84%] w-[80%] rounded-[58%_42%_50%_50%/52%_48%_52%_48%] bg-gradient-to-br from-[#dcebc6] to-[#c9e0a8]"
          />

          <div className="animate-float absolute left-[6%] top-[2%] aspect-square w-[46%]">
            <div className={circle}>
              <SmartImage image={images.heroSmoothie} sizes="300px" />
            </div>
          </div>
          <div className="animate-float absolute right-[1%] top-[12%] aspect-square w-[38%]" style={{ animationDelay: "1.5s" }}>
            <div className={circle}>
              <SmartImage image={images.heroLaddu} sizes="250px" />
            </div>
          </div>
          <div className="animate-float absolute bottom-0 left-[30%] aspect-square w-[46%]" style={{ animationDelay: "3s" }}>
            <div className={circle}>
              <SmartImage image={images.menuSandwich} sizes="300px" />
            </div>
          </div>

          {/* sparks */}
          <svg viewBox="0 0 40 40" aria-hidden="true" className="pointer-events-none absolute left-[2%] top-[2%] h-8 w-8 sm:h-12 sm:w-12">
            <path d="M8 30 14 22M20 34l2-10M30 30l-4-8" stroke="#4a8a27" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
          {/* mint leaves */}
          <div aria-hidden="true" className="animate-float absolute left-[-3%] top-[27%] aspect-[602/640] w-[21%] -rotate-[12deg]" style={{ animationDelay: "1s" }}>
            <SmartImage image={images.menuMint} sizes="140px" />
          </div>
          {/* blueberries */}
          <div aria-hidden="true" className="animate-float absolute left-[13%] top-[55%] aspect-[448/480] w-[15%]" style={{ animationDelay: "2s" }}>
            <SmartImage image={images.menuBlueberries} sizes="120px" />
          </div>
          {/* oats */}
          {[
            "right-[0%] top-[26%] rotate-[25deg]",
            "right-[2%] top-[34%] -rotate-[20deg]",
            "right-[1%] top-[42%] rotate-[50deg]",
            "left-[50%] top-[0%] -rotate-[30deg]",
          ].map((pos) => (
            <span key={pos} aria-hidden="true" className={`absolute h-2 w-3.5 rounded-full bg-[#ecd9a8] sm:h-3 sm:w-5 ${pos}`} />
          ))}
          {/* strawberry */}
          <div aria-hidden="true" className="animate-float absolute bottom-[6%] right-[0%] aspect-[480/464] w-[22%] rotate-[8deg]" style={{ animationDelay: "4s" }}>
            <SmartImage image={images.menuStrawberry} sizes="160px" />
          </div>
        </div>
      </div>

      {/* wavy bottom edge */}
      <svg aria-hidden="true" viewBox="0 0 1440 140" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-20 w-full sm:h-28">
        <path d="M0 80C180 30 360 20 560 60S960 120 1180 70 1380 40 1440 55V140H0Z" fill="#e6f1d6" fillOpacity=".75" />
        <path d="M0 100C240 60 440 70 700 100S1180 130 1440 90V140H0Z" fill="#fbfaf4" />
      </svg>
    </section>
  );
}
