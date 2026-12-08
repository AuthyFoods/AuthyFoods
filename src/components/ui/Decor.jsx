// Decorative leaf sprigs used in corners and section backgrounds.
export function LeafSprig({ className = "", flip = false }) {
  return (
    <svg
      viewBox="0 0 160 160"
      className={`pointer-events-none select-none ${flip ? "-scale-x-100" : ""} ${className}`}
      aria-hidden="true"
    >
      <path d="M20 150C55 110 85 70 140 18" stroke="#4a8a27" strokeWidth="3" fill="none" strokeLinecap="round" />
      {[
        [48, 112, -35],
        [70, 86, -40],
        [92, 62, -45],
        [114, 40, -50],
      ].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path d="M0 0C10-22 34-26 44-18 34-4 14 6 0 0Z" fill="#5fa332" opacity=".9" />
          <path d="M0 0C-4 22 12 40 24 42 26 26 14 8 0 0Z" fill="#84bd57" opacity=".85" />
        </g>
      ))}
      <path d="M140 18C150 8 158 6 158 6S152 20 140 18Z" fill="#5fa332" />
    </svg>
  );
}

export function SingleLeaf({ className = "" }) {
  return (
    <svg viewBox="0 0 40 40" className={`pointer-events-none ${className}`} aria-hidden="true">
      <path d="M4 36C4 16 16 4 36 4c0 20-12 32-32 32Z" fill="currentColor" />
      <path d="M6 34 30 10" stroke="#fff" strokeOpacity=".5" strokeWidth="1.4" />
    </svg>
  );
}

// Thin line + leaf divider under section titles
export function LeafDivider({ className = "" }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`} aria-hidden="true">
      <span className="h-px w-14 bg-brand-500/60" />
      <SingleLeaf className="h-4 w-4 text-brand-500" />
      <span className="h-px w-14 bg-brand-500/60" />
    </div>
  );
}
