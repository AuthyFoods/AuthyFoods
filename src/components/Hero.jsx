import { Crown } from "lucide-react";
import { WhatsAppIcon } from "./ui/WhatsApp";
import { whatsappLink, messages } from "@/data/site";
import SmartImage from "./ui/SmartImage";
import ParallaxSection from "./ui/ParallaxSection";
import { LeafSprig } from "./ui/Decor";
import { images } from "@/data/images";

// Little "sparkle" strokes next to the round images (as in the design)
function Sparks({ className = "" }) {
  return (
    <svg viewBox="0 0 40 40" className={`pointer-events-none ${className}`} aria-hidden="true">
      <path d="M8 30 14 22M20 34l2-10M30 30l-4-8" stroke="#4a8a27" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

const roundImage =
  "relative h-32 w-32 overflow-hidden rounded-full border-[6px] border-white shadow-[0_18px_40px_-12px_rgb(31_59_18/0.35)] lg:h-44 lg:w-44 xl:h-60 xl:w-60";

export default function Hero() {
  return (
    <ParallaxSection
      id="home"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_30%,#ffffff_0%,#fbfaf4_45%,#eef5e2_100%)] lg:flex lg:min-h-0 lg:flex-1 lg:flex-col"
    >
      {/* soft blurred leaves in the corners */}
      <LeafSprig className="parallax [--depth:-22px] absolute -left-10 -top-6 h-48 w-48 rotate-90 opacity-25 blur-[3px] sm:h-72 sm:w-72" />
      <LeafSprig flip className="parallax [--depth:-22px] absolute -right-10 -top-6 h-48 w-48 -rotate-90 opacity-25 blur-[3px] sm:h-72 sm:w-72" />

      {/* curved green band (kept before the content so it stays behind) */}
      <div className="absolute inset-x-0 bottom-0 h-[42%]" aria-hidden="true">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="heroBand" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#4a8a27" />
              <stop offset=".5" stopColor="#2b5118" />
              <stop offset="1" stopColor="#1f3b12" />
            </linearGradient>
          </defs>
          <path d="M0 40C300 230 1140 230 1440 40V320H0Z" fill="url(#heroBand)" />
          <path d="M0 40C300 230 1140 230 1440 40" fill="none" stroke="#fff" strokeWidth="14" strokeOpacity=".9" />
          <path d="M0 52C300 242 1140 242 1440 52" fill="none" stroke="#84bd57" strokeWidth="2" strokeOpacity=".6" />
        </svg>
      </div>

      <div className="relative mx-auto w-full max-w-[1360px] px-4 pt-6 sm:px-6 sm:pt-10 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:px-8 lg:pt-[2.5svh]">
        {/* text block */}
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="anim-rise whitespace-nowrap text-[2.55vw] font-bold uppercase tracking-[0.14em] text-brand-700 sm:text-xs sm:tracking-[0.28em]">
            Healthy <span className="mx-1.5">•</span> Sugar Free <span className="mx-1.5">•</span> Pure Superfood
          </p>
          <h1 className="anim-rise [--delay:0.1s] mt-3 font-heading text-[8.2vw] font-extrabold leading-[1.1] text-ink sm:text-5xl lg:mt-[1svh] lg:text-[clamp(2.5rem,7.2svh,4.1rem)]">
            Wholesome Meals
            <br />
            For a{" "}
            <span className="text-shimmer relative inline-block whitespace-nowrap text-brand-600">
              Healthier You
              <svg
                viewBox="0 0 240 18"
                preserveAspectRatio="none"
                className="absolute -bottom-3 left-0 h-4 w-full"
                aria-hidden="true"
              >
                <path className="anim-draw [--delay:0.7s]" pathLength="1" d="M4 14C60 5 150 2 236 8" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="anim-rise [--delay:0.25s] mx-auto mt-5 max-w-md text-sm text-muted sm:mt-6 sm:text-base lg:mt-[2.2svh]">
            Nutritious, delicious, and naturally energizing meals made from real, high-quality superfoods.
          </p>
          <div className="anim-rise [--delay:0.4s] mt-5 flex flex-col items-center gap-3 sm:mt-6 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4 lg:mt-[2svh]">
            <a
              href={whatsappLink(messages.order)}
              target="_blank"
              rel="noopener noreferrer"
              className="shine inline-flex w-full max-w-[280px] items-center justify-center gap-3 sm:w-auto rounded-full bg-gradient-to-r from-brand-900 to-brand-700 px-8 py-3 text-sm font-semibold text-white shadow-soft transition hover:brightness-115"
            >
              <WhatsAppIcon className="h-5 w-5" /> Order Now
            </a>
            <a
              href={whatsappLink(messages.subscribe)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full max-w-[280px] items-center justify-center gap-2 sm:w-auto rounded-full border-2 border-brand-700 bg-white/80 px-7 py-[10px] text-sm font-semibold text-brand-800 transition hover:bg-brand-50"
            >
              <Crown className="h-4 w-4" /> Subscribe
            </a>
          </div>
        </div>

        {/* phones only: leaves and sparks around the buttons */}
        <div className="pointer-events-none md:hidden" aria-hidden="true">
          <div className="animate-float absolute left-2 top-[33%] aspect-[602/640] w-12 -rotate-12">
            <SmartImage image={images.menuMint} sizes="60px" />
          </div>
          <div className="animate-float absolute right-3 top-[35%] aspect-[448/480] w-11 rotate-6" style={{ animationDelay: "1.5s" }}>
            <SmartImage image={images.menuBlueberries} sizes="60px" />
          </div>
          <Sparks className="absolute left-6 top-[43%] h-8 w-8 rotate-12" />
          <Sparks className="absolute right-6 top-[47%] h-8 w-8 -scale-x-100" />
        </div>

        {/* left round image */}
        <div className="anim-pop [--delay:0.45s] absolute left-4 top-44 hidden md:block lg:left-6 lg:top-48 xl:left-12 xl:top-36">
          <div className="parallax [--depth:28px]">
            <div className={`animate-float ${roundImage}`}>
              <SmartImage image={images.heroSmoothie} sizes="240px" priority />
            </div>
          </div>
          <Sparks className="parallax [--depth:14px] absolute -bottom-8 left-0 h-10 w-10 rotate-12" />
          <div className="parallax [--depth:46px] absolute -left-12 -top-10 w-20 -rotate-12 xl:-left-14 xl:w-24">
            <div className="animate-float aspect-[602/640]" style={{ animationDelay: "0.8s" }}>
              <SmartImage image={images.menuMint} sizes="100px" />
            </div>
          </div>
        </div>

        {/* right round image */}
        <div className="anim-pop [--delay:0.6s] absolute right-4 top-44 hidden md:block lg:right-6 lg:top-48 xl:right-12 xl:top-36">
          <div className="parallax [--depth:28px]">
            <div className={`animate-float ${roundImage}`} style={{ animationDelay: "1.5s" }}>
              <SmartImage image={images.heroLaddu} sizes="240px" priority />
            </div>
          </div>
          <Sparks className="parallax [--depth:14px] absolute -right-2 -top-8 h-10 w-10 -scale-x-100" />
          <div className="parallax [--depth:46px] absolute -bottom-12 -right-6 w-20 rotate-[8deg] xl:w-24">
            <div className="animate-float aspect-[480/464]" style={{ animationDelay: "2s" }}>
              <SmartImage image={images.menuStrawberry} sizes="100px" />
            </div>
          </div>
          <div className="parallax [--depth:46px] absolute -bottom-14 left-2 w-14 xl:w-16">
            <div className="animate-float aspect-[448/480]" style={{ animationDelay: "3s" }}>
              <SmartImage image={images.menuBlueberries} sizes="70px" />
            </div>
          </div>
        </div>

        {/* centre bowl sitting on the curved band; on desktop it takes the height that is left */}
        <div className="relative z-10 mt-4 flex justify-center lg:mt-2 lg:min-h-0 lg:flex-1">
          <div className="anim-bowl [--delay:0.3s] relative w-[90%] max-w-[460px] sm:w-full sm:max-w-[620px] lg:max-w-[760px]">
            <div data-fly-from className="relative aspect-[1200/792] w-full lg:aspect-auto lg:h-full">
              <div
                aria-hidden="true"
                className="parallax [--depth:-18px] absolute inset-x-[18%] bottom-0 h-8 rounded-[50%] bg-brand-950/45 blur-xl"
              />
              <div className="tilt-3d absolute inset-0">
                <div className="animate-float absolute inset-0">
                  <SmartImage
                    image={images.heroBowl}
                    sizes="(max-width: 640px) 100vw, 760px"
                    className="lg:object-bottom"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* phones only: round photos below the bowl */}
      <div className="relative z-10 mt-2 flex justify-center gap-8 md:hidden">
        {[images.heroSmoothie, images.heroLaddu].map((image, i) => (
          <div key={image.src} className="anim-pop" style={{ "--delay": `${0.5 + i * 0.15}s` }}>
            <div className="animate-float" style={{ animationDelay: `${i * 1.5}s` }}>
              <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-white shadow-soft">
                <SmartImage image={image} sizes="112px" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* spacer so the features card can overlap the band */}
      <div className="h-24 shrink-0 sm:h-28 lg:h-14" />
    </ParallaxSection>
  );
}
