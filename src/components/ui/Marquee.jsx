import { Leaf } from "lucide-react";

const words = [
  "Zero Sugar",
  "Pure Superfoods",
  "High in Protein",
  "Chef-Crafted",
  "Healthy Sweet Gifting",
  "Subscription Plans",
];

// Endless scrolling ribbon. The list is rendered twice so the loop has no gap.
export default function Marquee() {
  return (
    <div className="my-6 -rotate-1 scale-[1.02] overflow-hidden bg-gradient-to-r from-brand-900 via-brand-700 to-brand-900 py-3 text-white shadow-soft sm:py-4">
      <div className="marquee flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0" aria-hidden={copy === 1 ? true : undefined}>
            {[...words, ...words].map((word, i) => (
              <li
                key={i}
                className="flex items-center gap-5 pr-5 font-heading text-sm sm:gap-8 sm:pr-8 sm:text-lg font-extrabold uppercase tracking-wider"
              >
                {word}
                <Leaf className="h-5 w-5 fill-brand-400 text-brand-400" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
