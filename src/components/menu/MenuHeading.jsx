// Section heading used on the menu page: round icon, title with lines on both sides, short text
export default function MenuHeading({ icon: Icon, before, highlight, text }) {
  return (
    <div data-reveal="up" className="text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-brand-700 shadow-card ring-4 ring-white">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </span>
      <div className="mt-3 flex items-center justify-center gap-4 sm:gap-8">
        <span aria-hidden="true" className="hidden h-px w-24 bg-brand-300 sm:block lg:w-36" />
        <h2 className="font-heading text-3xl font-extrabold text-ink sm:text-4xl lg:text-5xl">
          {before} <span className="text-shimmer text-brand-600">{highlight}</span>
        </h2>
        <span aria-hidden="true" className="hidden h-px w-24 bg-brand-300 sm:block lg:w-36" />
      </div>
      <p className="mx-auto mt-3 max-w-xl text-base text-muted">{text}</p>
    </div>
  );
}
