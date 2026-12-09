import { Leaf, CandyOff, ShieldCheck } from "lucide-react";
import SmartImage from "./ui/SmartImage";
import { images } from "@/data/images";

const badges = [
  { icon: Leaf, label: "Healthy" },
  { icon: CandyOff, label: "Sugar Free" },
  { icon: ShieldCheck, label: "Pure Superfood" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 px-4 py-14 sm:py-24 sm:px-6 lg:py-32 lg:px-8">
      <div className="mx-auto grid max-w-[1360px] items-center gap-10 md:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div
          data-reveal="left"
          className={`relative mx-auto aspect-[1100/691] w-full max-w-[700px] ${
            images.aboutBowlGreen.cutout ? "" : "overflow-hidden rounded-[2rem] shadow-soft"
          }`}
        >
          <div className="scroll-spin absolute inset-0">
            <div className="animate-float absolute inset-0">
              <SmartImage image={images.aboutBowlGreen} sizes="(max-width: 768px) 100vw, 700px" />
            </div>
          </div>
          {/* real photos tucked around the bowl */}
          <div aria-hidden="true" className="animate-float absolute -bottom-6 right-[1%] aspect-[480/530] w-[27%] rotate-[6deg] sm:-bottom-8" style={{ animationDelay: "1s" }}>
            <SmartImage image={images.aboutBowl} sizes="190px" />
          </div>
          {[
            { image: images.aboutHands, pos: "-bottom-3 left-[2%] sm:-bottom-5", delay: "1s" },
            { image: images.aboutSuperfoods, pos: "-top-3 left-[1%] sm:-top-5", delay: "2.5s" },
          ].map(({ image, pos, delay }) => (
            <div key={image.src} aria-hidden="true" className={`animate-float absolute ${pos} w-[24%]`} style={{ animationDelay: delay }}>
              <div className="relative aspect-square overflow-hidden rounded-full border-4 border-white shadow-soft">
                <SmartImage image={image} sizes="170px" />
              </div>
            </div>
          ))}
        </div>

        <div data-reveal="right" className="text-center md:text-left">
          <h2 className="font-heading text-3xl font-extrabold text-ink sm:text-4xl lg:text-5xl">
            About <span className="text-shimmer text-brand-600">Authy Foods</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            Authy Foods is a health-focused food brand that brings you wholesome, sugar-free and high-protein meals
            and treats made from pure superfoods. Our goal is to make healthy eating simple, tasty, and a part of
            your everyday lifestyle.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Based in Pragathi Nagar, Bangalore, we make oatmeals, chia puddings, smoothie bowls, salads, soups and nuts
            and seeds laddus. Order on WhatsApp, Swiggy or Zomato.
          </p>
          <ul className="mt-8 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-4 md:justify-start">
            {badges.map(({ icon: Icon, label }, i) => (
              <li
                data-reveal="pop"
                data-delay={i * 150}
                key={label}
                className="flex flex-col items-center gap-2 rounded-2xl border border-brand-100 bg-white p-3 text-center text-xs sm:flex-row sm:gap-3 sm:rounded-full sm:py-2 sm:pl-2 sm:pr-6 sm:text-sm font-bold text-ink shadow-card transition hover:-translate-y-0.5 hover:shadow-soft"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                  <Icon className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
