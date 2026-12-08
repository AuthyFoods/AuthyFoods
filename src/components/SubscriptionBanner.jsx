import { CloudUpload } from "lucide-react";
import SmartImage from "./ui/SmartImage";
import { SingleLeaf } from "./ui/Decor";
import { images } from "@/data/images";
import { WhatsAppIcon } from "./ui/WhatsApp";
import { whatsappLink, messages } from "@/data/site";

export default function SubscriptionBanner() {
  return (
    <section id="subscription" className="scroll-mt-20 px-4 pt-14 sm:pt-24 sm:px-6 md:pb-8 lg:px-8">
      <div data-reveal="zoom" className="relative mx-auto grid max-w-[1360px] rounded-3xl border border-brand-100 bg-gradient-to-r from-white to-brand-50 shadow-soft md:grid-cols-[1.1fr_1fr]">
        {/* left green panel with curved edge */}
        <div className="relative flex items-center rounded-t-3xl bg-gradient-to-br from-brand-600 via-brand-800 to-brand-900 px-6 py-10 text-white sm:py-14 sm:px-10 md:rounded-l-3xl md:rounded-tr-none md:pr-24 md:[clip-path:ellipse(100%_135%_at_0%_50%)]">
          <div className="flex w-full flex-col items-center gap-5 text-center sm:w-auto sm:text-left sm:flex-row sm:items-center sm:gap-7">
            <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-white/30 bg-white/10">
              <CloudUpload className="h-10 w-10" strokeWidth={1.7} aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-heading text-2xl font-extrabold leading-tight sm:text-3xl">
                Cloud Services &amp;
                <br />
                Subscription Mode
              </h2>
              <p className="mx-auto mt-3 max-w-sm text-sm sm:mx-0 text-brand-100/90 sm:text-base">
                Enjoy our meals and healthy treats on a flexible, subscription-based plan.
              </p>
              <a
                href={whatsappLink(messages.subscribe)}
                target="_blank"
                rel="noopener noreferrer"
                className="shine mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-brand-800 transition hover:bg-brand-50"
              >
                <WhatsAppIcon className="h-5 w-5" /> Subscribe on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* gift box: pops out a little above and below the banner on desktop */}
        <div className="relative aspect-[900/829] md:-my-8 md:aspect-auto md:min-h-[430px]">
          <div className="scroll-zoom absolute inset-0">
            <div className="animate-float absolute inset-0">
              <SmartImage image={images.subscriptionBox} sizes="(max-width: 768px) 100vw, 540px" className="p-2" />
            </div>
          </div>
          <SingleLeaf className="absolute left-[4%] top-[34%] h-12 w-12 -rotate-45 text-brand-500" />
          <SingleLeaf className="absolute left-[9%] top-[48%] h-8 w-8 rotate-12 text-brand-400" />
          <SingleLeaf className="absolute right-[6%] top-[20%] h-9 w-9 rotate-45 text-brand-400" />
        </div>
      </div>
    </section>
  );
}
