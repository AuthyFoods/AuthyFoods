import { CircleCheck } from "lucide-react";
import SmartImage from "./ui/SmartImage";
import { images } from "@/data/images";

const reasons = [
  { title: "Healthy & Clean", text: "No refined sugar, no junk" },
  { title: "Superfood Powered", text: "Nutrient-dense ingredients" },
  { title: "Convenient & Tasty", text: "Healthy eating made easy" },
  { title: "Great for Gifting", text: "Nutritious, premium and unique" },
];

export default function WhyChoose() {
  return (
    <section className="px-4 pt-14 sm:pt-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1360px] gap-6 lg:grid-cols-2">
        <div data-reveal="left" className="order-2 flex flex-col justify-center rounded-3xl lg:order-none border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-6 shadow-card sm:p-10">
          <h2 className="font-heading text-3xl font-extrabold leading-tight text-brand-800 sm:text-4xl">
            Why Choose
            <br />
            Authy Foods?
          </h2>
          <ul className="mt-6 divide-y divide-brand-100">
            {reasons.map((r, i) => (
              <li
                data-reveal="left"
                data-delay={i * 140}
                key={r.title}
                className="grid grid-cols-[auto_1fr] items-center gap-x-4 py-3.5 sm:grid-cols-[auto_210px_1fr]"
              >
                <CircleCheck className="h-6 w-6 fill-brand-700 text-white" aria-hidden="true" />
                <span className="font-heading text-base font-bold text-ink">{r.title}</span>
                <span className="col-start-2 text-sm text-muted sm:col-start-auto">{r.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal="right" className="group relative aspect-[16/10] overflow-clip rounded-3xl shadow-soft lg:aspect-auto lg:min-h-[420px]">
          {/* object position keeps the bowl in view when the box is narrower than the photo */}
          <div className="scroll-grow absolute inset-0">
          <SmartImage
            image={images.whyChoose}
            sizes="(max-width: 1024px) 100vw, 680px"
            className="object-[65%_50%] transition-transform duration-700 group-hover:scale-105"
          />
          </div>
        </div>
      </div>
    </section>
  );
}
