import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight, ArrowUp, ChevronRight, Truck } from "lucide-react";
import Logo from "./ui/Logo";
import { InstagramIcon, SwiggyMark, ZomatoMark } from "./ui/BrandIcons";
import { WhatsAppIcon } from "./ui/WhatsApp";
import { navLinks, site, whatsappLink, messages, fullAddress, mapsUrl } from "@/data/site";

const tags = ["Healthy", "Sugar Free", "Pure Superfood"];

// color: the familiar brand colour of each service
const contacts = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: Mail, color: "bg-[#0078d4]" },
  { label: "Phone", value: `+91 ${site.phone}`, href: `tel:+91${site.phone}`, icon: Phone, color: "bg-[#25d366]" },
  { label: "Instagram", value: `@${site.instagram}`, href: site.instagramUrl, icon: InstagramIcon, external: true, color: "bg-[radial-gradient(circle_at_30%_107%,#fdf497_5%,#fd5949_45%,#d6249f_62%,#285aeb_92%)]" },
  { label: "Address", value: fullAddress, href: mapsUrl, icon: MapPin, external: true, color: "bg-[#ea4335]", note: "We deliver within 15-20 km" },
];

const apps = [
  { name: "Swiggy", href: site.swiggyUrl, Mark: SwiggyMark, markClass: "text-lg" },
  { name: "Zomato", href: site.zomatoUrl, Mark: ZomatoMark, markClass: "text-lg" },
];

function Heading({ children }) {
  return (
    <h3 className="font-heading text-lg font-extrabold text-white">
      {children}
      <span aria-hidden="true" className="mt-2 block h-1 w-10 rounded-full bg-brand-400" />
    </h3>
  );
}

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative mt-4 overflow-hidden rounded-t-[40px] bg-gradient-to-br from-brand-800 via-brand-900 to-brand-950 text-brand-100"
    >
      <span aria-hidden="true" className="absolute -left-24 -top-32 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" />
      <span aria-hidden="true" className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-brand-400/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1360px] grid-cols-2 gap-x-5 gap-y-10 px-6 py-12 sm:gap-10 sm:py-14 lg:grid-cols-[1.35fr_0.8fr_1.25fr_1fr] lg:px-8">
        <div data-reveal="up" className="col-span-2 sm:col-span-1">
          <Logo light size="lg" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-brand-100/80">
            Wholesome meals and healthy treats made from real, high-quality superfoods.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal="up" data-delay="120">
          <Heading>Quick Links</Heading>
          <ul className="mt-5 space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group inline-flex items-center gap-1.5 transition hover:text-white">
                  <ChevronRight
                    className="h-4 w-4 text-brand-400 transition group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal="up" data-delay="240" className="order-last col-span-2 sm:order-none sm:col-span-1">
          <Heading>Get in Touch</Heading>
          <ul className="mt-5 space-y-4">
            {contacts.map(({ label, value, href, icon: Icon, external, color, note }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-3"
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white shadow-lg transition group-hover:scale-110 ${color}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-brand-100/60">{label}</span>
                    <span className="block text-sm font-bold text-white [overflow-wrap:anywhere]">{value}</span>
                    {note && (
                      <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-brand-400/25 px-3 py-1 text-xs font-extrabold text-white ring-1 ring-brand-300/60">
                        <Truck className="h-3.5 w-3.5 text-brand-200" aria-hidden="true" />
                        {note}
                      </span>
                    )}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal="up" data-delay="360">
          <Heading>Order On</Heading>
          <div className="mt-5 flex flex-col gap-3">
            <a
              href={whatsappLink(messages.order)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 w-full max-w-[220px] items-center justify-center gap-2 rounded-2xl bg-[#25d366] text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-1"
            >
              <WhatsAppIcon className="h-6 w-6" /> WhatsApp
            </a>
            {apps.map(({ name, href, Mark, markClass }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Order on ${name}`}
                className="group flex h-14 w-full max-w-[220px] items-center justify-between rounded-2xl bg-white px-3 shadow-lg sm:px-5 transition hover:-translate-y-1 motion-reduce:hover:translate-y-0"
              >
                <Mark className={markClass} />
                <ArrowUpRight
                  className="h-5 w-5 text-brand-800 transition group-hover:rotate-45"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      <p className="relative mx-auto max-w-[1360px] px-6 pb-6 text-center text-xs leading-relaxed text-brand-100/70 lg:px-8">
        <span className="font-bold text-white">Healthy food near you:</span>{" "}
        {[site.address.area, ...site.nearbyAreas].join(" · ")}, {site.address.city}. We deliver within 15-20 km, message us to
        check delivery to your area.
      </p>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-brand-100/70 sm:flex-row lg:px-8">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <a href="#home" className="inline-flex items-center gap-2 transition hover:text-white">
            Back to top <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
