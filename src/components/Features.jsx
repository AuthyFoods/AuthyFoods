import { Leaf, Dumbbell, Sprout, ChefHat } from "lucide-react";

const features = [
  { icon: Leaf, title: "No Added Sugar", text: "Naturally sweet & healthy" },
  { icon: Dumbbell, title: "High in Protein", text: "Fuel for an active life" },
  { icon: Sprout, title: "Pure Superfoods", text: "Real, clean ingredients" },
  { icon: ChefHat, title: "Chef-Crafted", text: "Nutritious & delicious" },
];

export default function Features() {
  return (
    <section className="relative z-20 -mt-20 px-3 sm:-mt-24 sm:px-6 lg:-mt-12 lg:px-8 lg:pb-3">
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-2 rounded-[28px] border border-white bg-white/90 p-2 shadow-[0_24px_50px_-20px_rgb(21_41_12/0.45)] ring-1 ring-brand-100 backdrop-blur-md sm:gap-3 sm:p-3 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="group flex items-center gap-2 rounded-[20px] sm:flex-col sm:gap-3 bg-gradient-to-br from-brand-50 to-white px-2 py-3 text-left ring-1 sm:px-3 sm:py-4 sm:text-center ring-brand-100/70 transition duration-300 hover:-translate-y-1 hover:shadow-card hover:ring-brand-400 motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:flex-row lg:justify-center lg:py-3 lg:text-left xl:gap-4"
          >
            <span className="flex h-10 w-10 shrink-0 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-[0_10px_18px_-8px_rgb(56_106_31/0.9)] transition duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none xl:h-14 xl:w-14">
              <Icon className="h-5 w-5 sm:h-6 sm:w-6 xl:h-7 xl:w-7" strokeWidth={2} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="font-heading text-[3.3vw] font-bold leading-tight text-ink sm:text-base">{title}</h3>
              <p className="mt-0.5 text-[2.9vw] leading-snug text-muted sm:text-sm">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
