/** Decorative site-contour lines for dark sections. */
export function ContourLines() {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 size-full text-white/[0.08]" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor">
      {Array.from({ length: 14 }, (_, i) => {
        const r = 70 + i * 46;
        return (
          <path
            key={i}
            d={`M ${960 - r} 380 C ${960 - r} ${380 - r * 0.7}, ${960 - r * 0.2} ${380 - r * 1.05}, ${960 + r * 0.55} ${380 - r * 0.7} S ${960 + r * 1.1} ${380 + r * 0.4}, ${960 + r * 0.35} ${380 + r * 0.8} S ${960 - r} ${380 + r * 0.65}, ${960 - r} 380 Z`}
          />
        );
      })}
    </svg>
  );
}
