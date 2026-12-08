import { LeafDivider } from "./Decor";

// "Explore Our <Healthy> Selections" style heading
export default function SectionTitle({ before, highlight, after, divider = false, className = "" }) {
  return (
    <div data-reveal="up" className={`text-center ${className}`}>
      <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl lg:text-[38px]">
        {before} <span className="text-shimmer text-brand-600">{highlight}</span> {after}
      </h2>
      {divider && <LeafDivider className="mt-3" />}
    </div>
  );
}
