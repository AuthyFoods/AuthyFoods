import { ArrowRight, ShoppingBasket, SlidersHorizontal, Truck } from "lucide-react";
import SectionTitle from "./ui/SectionTitle";
import SmartImage from "./ui/SmartImage";
import { itemImage } from "@/data/menu";

const steps = [
  { icon: ShoppingBasket, title: "1. Message Us", text: "Say hi on WhatsApp and pick a plan", photo: itemImage("Blueberry Smoothie Bowl") },
  { icon: SlidersHorizontal, title: "2. Customize", text: "Tell us your meals and preferences", photo: itemImage("Avocado Toast") },
  { icon: Truck, title: "3. Get it Delivered", text: "Fresh, healthy meals at your doorstep", photo: itemImage("Strawberry Smoothie") },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 px-4 pb-8 pt-14 sm:pt-20 sm:px-6 lg:px-8 lg:pt-24">
      <SectionTitle before="How to Get Your" highlight="Healthy Meals" />

      <ol className="mx-auto mt-8 flex max-w-5xl flex-col items-center gap-4 sm:mt-12 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
        {steps.map(({ icon: Icon, title, text, photo }, i) => (
          <li key={title} className="flex w-full sm:contents">
            <div data-reveal="up" data-delay={i * 180} className="group flex w-full items-center gap-5 rounded-3xl border border-brand-100 bg-white p-4 text-left shadow-card sm:w-auto sm:max-w-[240px] sm:flex-col sm:gap-0 sm:border-0 sm:bg-transparent sm:p-0 sm:text-center sm:shadow-none">
              <span className="relative h-20 w-20 shrink-0 transition duration-300 group-hover:-translate-y-1 motion-reduce:transition-none sm:h-28 sm:w-28">
                <span className="absolute inset-0 overflow-hidden rounded-full border-4 border-white shadow-soft ring-4 ring-brand-100">
                  <SmartImage image={photo} sizes="112px" />
                </span>
                <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-soft ring-2 ring-white sm:h-10 sm:w-10">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} aria-hidden="true" />
                </span>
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
