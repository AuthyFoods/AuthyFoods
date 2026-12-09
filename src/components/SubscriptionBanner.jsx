import { CalendarCheck, Gift, UtensilsCrossed } from "lucide-react";
import SmartImage from "./ui/SmartImage";
import { images } from "@/data/images";
import { itemImage } from "@/data/menu";
import { WhatsAppIcon } from "./ui/WhatsApp";
import { whatsappLink, messages } from "@/data/site";

const collage = [
  { image: images.collageBowl, pos: "left-0 top-0 w-[56%]", tilt: "-rotate-6", delay: "0s" },
  { image: images.collageGift, pos: "right-0 top-[4%] w-[46%]", tilt: "rotate-6", delay: "1.2s" },
  { image: images.collageLaddus, pos: "bottom-0 left-[3%] w-[46%]", tilt: "rotate-3", delay: "2.4s" },
  { image: images.collageChoco, pos: "bottom-[2%] right-[2%] w-[52%]", tilt: "-rotate-3", delay: "3.6s" },
];

const perks = [
  { icon: UtensilsCrossed, label: "Daily Meals" },
  { icon: Gift, label: "Healthy Gifting" },
  { icon: CalendarCheck, label: "Flexible Plan" },
];

// dark full-width banner, the box on the left: a different shape from the light cards around it
export default function SubscriptionBanner() {
  return (
    <section id="subscription" className="scroll-mt-20 px-4 pt-14 sm:pt-24 sm:px-6 md:pb-8 lg:px-8">
      <div
        data-reveal="zoom"
        className="relative mx-auto grid max-w-[1360px] items-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-900 via-brand-800 to-brand-950 shadow-soft md:grid-cols-[1fr_1.05fr] md:overflow-visible"
      >
        {/* soft glows and a faint dotted texture */}
        <span aria-hidden="true" className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-brand-300/15 blur-3xl" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-[0.07] [background-image:radial-gradient(#fff_1.2px,transparent_1.2px)] [background-size:22px_22px]"
        />

        {/* photo collage on the left, taken from the menu */}
        <div className="relative flex justify-center px-6 pb-2 pt-10 md:px-10 md:py-12">
          <div className="scroll-zoom relative aspect-square w-full max-w-[400px]">
            {collage.map(({ image, pos, tilt, delay }) => (
              <div key={image.src} className={`animate-float absolute ${pos}`} style={{ animationDelay: delay }}>
                <div className={`relative aspect-square overflow-hidden rounded-3xl border-[5px] border-white shadow-[0_20px_40px_-18px_rgb(0_0_0/0.65)] ${tilt}`}>
                  <SmartImage image={image} sizes="220px" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* real photos on the right, desktop only */}
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-8 top-0 hidden w-48 lg:block xl:right-12">
          <div className="animate-float absolute right-2 top-6 aspect-square w-36 xl:w-40">
            <div className="relative h-full w-full overflow-hidden rounded-full border-[5px] border-white shadow-soft">
              <SmartImage image={itemImage("Mixberry Smoothie Bowl")} sizes="160px" />
            </div>
          </div>
          <div className="animate-float absolute bottom-6 left-0 aspect-square w-28 xl:w-32" style={{ animationDelay: "1.8s" }}>
            <div className="relative h-full w-full overflow-hidden rounded-full border-[5px] border-white shadow-soft">
              <SmartImage image={itemImage("Kiwi Smoothie Bowl")} sizes="130px" />
            </div>
          </div>
        </div>

        <div className="relative px-6 pb-10 text-center text-white sm:px-10 md:py-14 md:pl-4 md:pr-12 md:text-left lg:pr-60">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-300">Subscription Mode</p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight sm:text-4xl">
            Cloud Services &amp; <span className="text-brand-300">Subscription</span> Mode
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-brand-100/90 sm:text-base md:mx-0">
            Enjoy our meals and healthy treats on a flexible, subscription-based plan.
          </p>

          <ul className="mt-6 flex flex-wrap justify-center gap-2.5 md:justify-start">
            {perks.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 py-1.5 pl-2 pr-4 text-sm font-bold backdrop-blur-sm"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-brand-800">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>

          <a
            href={whatsappLink(messages.subscribe)}
            target="_blank"
            rel="noopener noreferrer"
            className="shine mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-brand-800 transition hover:bg-brand-50"
          >
            <WhatsAppIcon className="h-5 w-5" /> Subscribe on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
