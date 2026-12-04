import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Every drawing here is captioned so it is never mistaken for a real app screen. */
function Figure({ children, caption, className }: { children: ReactNode; caption: string; className?: string }) {
  return (
    <figure className={cn("w-full max-w-md", className)}>
      <div className="overflow-hidden rounded-card border border-border bg-background text-foreground shadow-card">{children}</div>
      <figcaption className="mt-3 text-center text-[13px] opacity-80">{caption}</figcaption>
    </figure>
  );
}

export function ArIllustration() {
  return (
    <Figure caption="Illustration of AR measurement, not an app screenshot.">
      <svg viewBox="0 0 400 300" role="img" aria-label="A distance measured between two points on a floor" className="w-full bg-primary-dark">
        <path d="M40 90 L200 55 L360 90 M200 55 V10 M40 90 V260 M360 90 V260 M40 260 L200 175 L360 260 M200 55 V175" stroke="#ffffff" strokeOpacity=".25" fill="none" />
        <path d="M95 235 H305" stroke="#f07832" strokeWidth="3" strokeDasharray="8 6" />
        <circle cx="95" cy="235" r="8" fill="#f07832" />
        <circle cx="305" cy="235" r="8" fill="#f07832" />
        <rect x="160" y="202" width="80" height="26" rx="8" fill="#ffffff" />
        <text x="200" y="220" textAnchor="middle" fontSize="14" fontWeight="700" fill="#17201d">3.20 m</text>
      </svg>
    </Figure>
  );
}

export function LevelIllustration() {
  return (
    <Figure caption="Illustration of the digital level, not an app screenshot.">
      <svg viewBox="0 0 400 300" role="img" aria-label="A two-axis bubble level reading close to zero" className="w-full bg-primary-dark">
        <g fill="none" stroke="#ffffff" strokeOpacity=".3">
          <circle cx="200" cy="140" r="104" />
          <circle cx="200" cy="140" r="62" />
          <circle cx="200" cy="140" r="24" />
          <path d="M80 140 H320 M200 20 V260" />
        </g>
        <circle cx="209" cy="134" r="18" fill="#f07832" />
        <text x="200" y="284" textAnchor="middle" fontSize="16" fontWeight="700" fill="#ffffff">X 0.4°   Y 0.2°</text>
      </svg>
    </Figure>
  );
}

const rooms = [
  { x: 20, y: 30, w: 200, h: 140, name: "Living", size: "5.0 × 3.5 m" },
  { x: 220, y: 30, w: 160, h: 140, name: "Bedroom 1", size: "4.0 × 3.5 m" },
  { x: 20, y: 170, w: 140, h: 120, name: "Kitchen", size: "3.5 × 3.0 m" },
  { x: 160, y: 170, w: 80, h: 120, name: "Bath", size: "2.0 × 3.0 m" },
  { x: 240, y: 170, w: 140, h: 120, name: "Bedroom 2", size: "3.5 × 3.0 m" },
];

export function FloorPlanIllustration() {
  return (
    <Figure caption="Illustrative conceptual plan with sample dimensions, not an app export.">
      <svg viewBox="0 0 400 304" role="img" aria-label="Conceptual two-dimensional floor plan with five rooms" className="w-full bg-surface">
        <path d="M20 16 H380 M20 10 V22 M380 10 V22" stroke="#a84a12" fill="none" />
        <rect x="172" y="8" width="56" height="16" fill="#f7f8f7" />
        <text x="200" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#a84a12">9.0 m</text>
        {rooms.map((r) => (
          <g key={r.name}>
            <rect x={r.x} y={r.y} width={r.w} height={r.h} fill="#ffffff" stroke="#173d32" strokeWidth="4" />
            <text x={r.x + r.w / 2} y={r.y + r.h / 2 - 3} textAnchor="middle" fontSize="12" fontWeight="700" fill="#17201d">{r.name}</text>
            <text x={r.x + r.w / 2} y={r.y + r.h / 2 + 14} textAnchor="middle" fontSize="10" fill="#5f6a66">{r.size}</text>
          </g>
        ))}
        <path d="M45 255 V145 H355 V255" fill="none" stroke="#f07832" strokeWidth="2.5" strokeDasharray="6 6" />
      </svg>
    </Figure>
  );
}

const quoteRows = [
  ["PCC", "8 m³", "6,000", "48,000"],
  ["Brickwork", "12 m³", "7,000", "84,000"],
  ["Plastering", "120 m²", "250", "30,000"],
  ["Floor tiling", "60 m²", "900", "54,000"],
];

export function QuoteSample() {
  return (
    <Figure caption="Illustrative layout with sample figures, not an export from the app." className="max-w-lg">
      <div className="p-4 sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b-2 border-primary pb-4">
          <div>
            <p className="font-bold text-primary">Estimate</p>
            <p className="text-[13px] text-muted">Sample project</p>
          </div>
          <p className="text-[13px] text-muted">Amounts in ₹</p>
        </div>
        <table className="mt-3 w-full text-[13px] sm:text-sm">
          <thead>
            <tr className="text-left text-muted">
              <th className="py-2 font-medium">Item</th>
              <th className="py-2 text-right font-medium">Qty</th>
              <th className="py-2 text-right font-medium">Rate</th>
              <th className="py-2 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {quoteRows.map(([item, qty, rate, amount]) => (
              <tr key={item} className="border-t border-border">
                <td className="py-2.5">{item}</td>
                <td className="py-2.5 text-right">{qty}</td>
                <td className="py-2.5 text-right">{rate}</td>
                <td className="py-2.5 text-right font-medium">{amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-2 flex justify-between rounded-button bg-primary-light px-4 py-3 font-bold">
          <span>Total</span>
          <span>₹2,16,000</span>
        </div>
      </div>
    </Figure>
  );
}
