import Link from "next/link";
import { ArrowRight, Home, UtensilsCrossed } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmartImage from "@/components/ui/SmartImage";
import { WhatsAppFloat, WhatsAppIcon } from "@/components/ui/WhatsApp";
import { images } from "@/data/images";
import { site, whatsappLink, messages } from "@/data/site";

export const metadata = {
  title: `Page not found | ${site.name}`,
  description: "This page is not on our menu. Head back home or see what we are serving.",
};

const links = [
  { href: "/menu", label: "Our Menu" },
  { href: "/#subscription", label: "Subscription" },
  { href: "/#about", label: "About Us" },
  { href: "/#contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_20%,#ffffff_0%,#fbfaf4_45%,#eef5e2_100%)]">
        {/* soft shapes + real fruit around the number */}
        <span aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-200/50 blur-3xl" />
        <span aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-brand-300/30 blur-3xl" />
        <div aria-hidden="true" className="animate-float pointer-events-none absolute left-[6%] top-[14%] hidden aspect-[602/640] w-20 -rotate-12 sm:block lg:w-28">
          <SmartImage image={images.menuMint} sizes="120px" />
        </div>
        <div aria-hidden="true" className="animate-float pointer-events-none absolute bottom-[14%] right-[7%] hidden aspect-[480/464] w-20 rotate-[10deg] sm:block lg:w-28" style={{ animationDelay: "1.5s" }}>
          <SmartImage image={images.menuStrawberry} sizes="120px" />
        </div>
        <div aria-hidden="true" className="animate-float pointer-events-none absolute bottom-[18%] left-[10%] hidden aspect-[448/480] w-14 sm:block lg:w-20" style={{ animationDelay: "3s" }}>
          <SmartImage image={images.menuBlueberries} sizes="90px" />
        </div>

        <section className="relative mx-auto flex min-h-[72svh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center sm:py-24">
          <p className="anim-rise text-xs font-bold uppercase tracking-[0.3em] text-brand-700">Oops, empty plate</p>

          {/* 4 [bowl] 4 */}
          <div className="anim-rise [--delay:0.1s] mt-4 flex items-center justify-center gap-1 font-heading font-extrabold leading-none text-brand-800 sm:gap-3">
            <span className="text-[6.5rem] sm:text-[11rem]">4</span>
            <span className="animate-float relative h-24 w-24 shrink-0 sm:h-44 sm:w-44">
              <span className="absolute inset-0 rounded-full border-[5px] border-white bg-[radial-gradient(circle_at_50%_40%,#ffffff_0%,#f2f8ea_55%,#d9ebc3_100%)] shadow-soft" />
              <span className="absolute inset-1.5 sm:inset-3">
                <SmartImage image={images.heroBowl} sizes="180px" />
              </span>
            </span>
            <span className="text-[6.5rem] sm:text-[11rem]">4</span>
          </div>

          <h1 className="anim-rise [--delay:0.2s] mt-6 font-heading text-3xl font-extrabold text-ink sm:text-4xl">
            This page is not on our <span className="text-shimmer text-brand-600">menu</span>
          </h1>
          <p className="anim-rise [--delay:0.3s] mx-auto mt-3 max-w-md text-sm text-muted sm:text-base">
            The link may be broken or the page has moved. Let&apos;s get you back to something healthy and tasty.
          </p>

          <div className="anim-rise [--delay:0.4s] mt-8 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
            <Link
              href="/"
              className="shine group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-brand-700 to-brand-600 py-2 pl-7 pr-2 text-sm font-extrabold text-white shadow-soft transition hover:brightness-110"
            >
              <Home className="h-4 w-4" aria-hidden="true" /> Back to Home
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-brand-800 transition group-hover:translate-x-1">
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </Link>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full border-2 border-brand-700 bg-white/70 px-6 py-[11px] text-sm font-extrabold text-brand-800 transition hover:bg-brand-700 hover:text-white"
            >
              <UtensilsCrossed className="h-4 w-4" aria-hidden="true" /> See the Menu
            </Link>
            <a
              href={whatsappLink(messages.order)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-[11px] text-sm font-extrabold text-brand-800 shadow-card ring-1 ring-brand-100 transition hover:-translate-y-0.5 hover:shadow-soft"
            >
              <WhatsAppIcon className="h-5 w-5" /> Order on WhatsApp
            </a>
          </div>

          <ul className="anim-rise [--delay:0.5s] mt-10 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-sm text-muted">
            <li className="font-bold text-ink/70">Or try:</li>
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="rounded-full bg-white px-4 py-1.5 font-bold text-brand-800 shadow-card ring-1 ring-brand-100 transition hover:bg-brand-50">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
