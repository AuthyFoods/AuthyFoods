import Image from "next/image";
import { Quote, Star } from "lucide-react";
import SectionTitle from "./ui/SectionTitle";
import InfiniteSlider from "./ui/InfiniteSlider";
import { testimonials } from "@/data/testimonials";

function ReviewCard({ name, quote, rating, photo }) {
  return (
    <figure className="relative flex h-full flex-col rounded-3xl border border-brand-100 bg-white p-7 shadow-card">
      <Quote className="absolute right-6 top-6 h-10 w-10 fill-brand-100 text-brand-100" aria-hidden="true" />

      <div className="relative flex gap-1" role="img" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-5 w-5 ${i < rating ? "fill-amber-400 text-amber-400" : "fill-brand-100 text-brand-100"}`}
            aria-hidden="true"
          />
        ))}
      </div>

      <blockquote className="relative mt-4 flex-1 text-sm leading-relaxed text-ink/85">“{quote}”</blockquote>

      <figcaption className="mt-6 flex items-center gap-3 border-t border-brand-100 pt-5">
        {photo ? (
          <Image src={photo} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
        ) : (
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 text-lg font-extrabold text-white"
            aria-hidden="true"
          >
            {name.charAt(0)}
          </span>
        )}
        <span className="font-heading text-base font-extrabold text-ink">{name}</span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  return (
    <section className="px-4 pt-14 sm:pt-20 sm:px-6 lg:px-8">
      <SectionTitle before="Happy" highlight="Stories" after="From Them" />

      <div data-reveal="up" className="mx-auto mt-8 max-w-[1360px]">
        <InfiniteSlider
          label="Customer reviews"
          slides={testimonials.map((t) => (
            <ReviewCard key={t.name} {...t} />
          ))}
        />
      </div>
    </section>
  );
}
