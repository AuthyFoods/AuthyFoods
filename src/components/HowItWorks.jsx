import { ArrowRight, ShoppingBasket, SlidersHorizontal, Truck } from "lucide-react";
import SectionTitle from "./ui/SectionTitle";

const steps = [
  { icon: ShoppingBasket, title: "1. Message Us", text: "Say hi on WhatsApp and pick a plan" },
  { icon: SlidersHorizontal, title: "2. Customize", text: "Tell us your meals and preferences" },
  { icon: Truck, title: "3. Get it Delivered", text: "Fresh, healthy meals at your doorstep" },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 px-4 pb-8 pt-14 sm:pt-20 sm:px-6 lg:px-8 lg:pt-24">
      <SectionTitle before="How to Get Your" highlight="Healthy Meals" />

      <ol className="mx-auto mt-8 flex max-w-5xl flex-col items-center gap-4 sm:mt-12 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
        {steps.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="flex w-full sm:contents">
            <div data-reveal="up" data-delay={i * 180} className="group flex w-full items-center gap-5 rounded-3xl border border-brand-100 bg-white p-4 text-left shadow-card sm:w-auto sm:max-w-[240px] sm:flex-col sm:gap-0 sm:border-0 sm:bg-transparent sm:p-0 sm:text-center sm:shadow-none">
              <span className="flex h-16 w-16 shrink-0 items-center sm:h-24 sm:w-24 justify-center rounded-full bg-brand-100 text-brand-700 ring-8 ring-brand-50 transition duration-300 group-hover:-translate-y-1 group-hover:bg-brand-700 group-hover:text-white motion-reduce:transition-none">
                <Icon className="h-8 w-8 sm:h-11 sm:w-11" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <div>
              <h3 className="sm:mt-6 font-heading text-lg font-extrabold text-ink lg:text-xl">{title}</h3>
              <p className="mt-1 max-w-[200px] text-sm text-muted sm:mt-2">{text}</p>
              </div>
            </div>
            {i < steps.length - 1 && (
              <ArrowRight
                data-reveal="pop"
                data-delay={i * 180 + 120}
                className="mt-9 hidden h-6 w-6 shrink-0 text-brand-500 sm:block lg:h-8 lg:w-8"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
