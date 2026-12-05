import type { ReactNode } from "react";
import type { Dictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type IllustrationText = Dictionary["illustrations"];

/** Every drawing here is captioned so it is never mistaken for a real app screen. */
function Figure({ children, caption, className }: { children: ReactNode; caption: string; className?: string }) {
  return (
    <figure className={cn("w-full max-w-md", className)}>
      <div className="overflow-hidden rounded-card border border-border bg-background text-foreground shadow-card">{children}</div>
      <figcaption className="mt-3 text-center text-[13px] opacity-80">{caption}</figcaption>
    </figure>
  );
}

export function ArIllustration({ t }: { t: IllustrationText }) {
  return (
    <Figure caption={t.arCaption}>
      <svg viewBox="0 0 400 300" role="img" aria-label={t.arAria} className="w-full bg-primary-dark">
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

export function LevelIllustration({ t }: { t: IllustrationText }) {
  return (
    <Figure caption={t.levelCaption}>
      <svg viewBox="0 0 400 300" role="img" aria-label={t.levelAria} className="w-full bg-primary-dark">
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

export function CompassIllustration({ t }: { t: IllustrationText }) {
  const d = t.compassDirs;
  const ticks = Array.from({ length: 36 }, (_, i) => i * 10);
  return (
    <Figure caption={t.compassCaption}>
      <svg viewBox="0 0 400 300" role="img" aria-label={t.compassAria} className="w-full bg-primary-dark">
        <circle cx="200" cy="140" r="108" fill="none" stroke="#ffffff" strokeOpacity=".3" strokeWidth="2" />
        {ticks.map((deg) => (
          <line
            key={deg}
            x1="200"
            y1={deg % 90 === 0 ? 40 : 36}
            x2="200"
            y2="48"
            stroke="#ffffff"
            strokeOpacity={deg % 90 === 0 ? 0.8 : 0.35}
            strokeWidth={deg % 90 === 0 ? 3 : 1.5}
            transform={`rotate(${deg} 200 140)`}
          />
        ))}
        <g fill="#ffffff" fontSize="18" fontWeight="700" textAnchor="middle">
          <text x="200" y="76" fill="#ffa366">{d.n}</text>
          <text x="266" y="146">{d.e}</text>
          <text x="200" y="220">{d.s}</text>
          <text x="134" y="146">{d.w}</text>
        </g>
        <g transform="rotate(32 200 140)">
          <path d="M200 64 L212 140 L188 140 Z" fill="#f07832" />
          <path d="M200 216 L212 140 L188 140 Z" fill="#ffffff" fillOpacity=".55" />
        </g>
        <circle cx="200" cy="140" r="7" fill="#ffffff" />
        <text x="200" y="284" textAnchor="middle" fontSize="16" fontWeight="700" fill="#ffffff">{t.compassBearing}</text>
      </svg>
    </Figure>
  );
}

export function MapIllustration({ t }: { t: IllustrationText }) {
  return (
    <Figure caption={t.mapCaption}>
      <svg viewBox="0 0 400 300" role="img" aria-label={t.mapAria} className="w-full bg-primary-dark">
        <g fill="#ffffff" fillOpacity=".07">
          <rect x="20" y="20" width="110" height="80" rx="6" />
          <rect x="150" y="20" width="120" height="80" rx="6" />
          <rect x="290" y="20" width="90" height="80" rx="6" />
          <rect x="20" y="130" width="110" height="140" rx="6" />
          <rect x="290" y="130" width="90" height="140" rx="6" />
          <rect x="150" y="200" width="120" height="70" rx="6" />
        </g>
        <rect x="150" y="130" width="120" height="50" rx="6" fill="#8fd0b5" fillOpacity=".25" stroke="#8fd0b5" strokeDasharray="5 4" />
        <path d="M10 115 H390 M140 10 V290 M280 10 V290 M140 190 H280" stroke="#ffffff" strokeOpacity=".35" strokeWidth="6" strokeLinecap="round" />
        <path d="M60 250 C 90 200, 120 190, 140 190 S 200 175, 210 160" fill="none" stroke="#f07832" strokeWidth="3" strokeDasharray="7 6" />
        <path d="M210 112 c-17 0 -28 12 -28 27 c0 20 28 41 28 41 s28 -21 28 -41 c0 -15 -11 -27 -28 -27 z" fill="#f07832" />
        <circle cx="210" cy="139" r="9" fill="#0d2821" />
        <circle cx="60" cy="250" r="7" fill="#ffffff" />
        <rect x="236" y="96" width="70" height="26" rx="8" fill="#ffffff" />
        <text x="271" y="114" textAnchor="middle" fontSize="13" fontWeight="700" fill="#17201d">{t.mapSite}</text>
      </svg>
    </Figure>
  );
}

export function BackupIllustration({ t, lang }: { t: IllustrationText; lang: Locale }) {
  const small = lang === "ta" ? 10 : 12;
  const phone = (x: number, label: string) => (
    <g>
      <rect x={x} y="95" width="78" height="140" rx="14" fill="#0b0f0e" stroke="#ffffff" strokeOpacity=".4" strokeWidth="2" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={x + 12} y={115 + i * 26} width="54" height="16" rx="4" fill="#8fd0b5" fillOpacity={0.35 + i * 0.15} />
      ))}
      <text x={x + 39} y="258" textAnchor="middle" fontSize={small} fontWeight="700" fill="#ffffff">{label}</text>
    </g>
  );
  return (
    <Figure caption={t.backupCaption}>
      <svg viewBox="0 0 400 300" role="img" aria-label={t.backupAria} className="w-full bg-primary-dark">
        <path d="M150 74 c0 -24 20 -42 44 -42 c18 0 33 10 40 25 c22 -2 40 14 40 35 c0 19 -15 34 -34 34 h-84 c-19 0 -34 -14 -34 -32 c0 -13 7 -23 18 -28 z" fill="#ffffff" fillOpacity=".12" stroke="#ffffff" strokeOpacity=".5" strokeWidth="2" />
        {t.backupItems.map((item, i) => (
          <g key={item}>
            <rect x={140 + i * 42} y="70" width="38" height="20" rx="5" fill="#f07832" />
            <text x={159 + i * 42} y="84" textAnchor="middle" fontSize={lang === "ta" ? 6.5 : 8} fontWeight="700" fill="#0d2821">{item}</text>
          </g>
        ))}
        {phone(30, t.backupFrom)}
        {phone(292, t.backupTo)}
        <path d="M110 140 C 130 110, 140 120, 150 118" fill="none" stroke="#f07832" strokeWidth="3" markerEnd="url(#arrow-up)" />
        <path d="M250 118 C 262 120, 272 112, 288 140" fill="none" stroke="#8fd0b5" strokeWidth="3" markerEnd="url(#arrow-down)" />
        <defs>
          <marker id="arrow-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#f07832" />
          </marker>
          <marker id="arrow-down" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#8fd0b5" />
          </marker>
        </defs>
      </svg>
    </Figure>
  );
}

export function FloorPlanIllustration({ t, lang }: { t: IllustrationText; lang: Locale }) {
  const r = t.rooms;
  const rooms = [
    { x: 20, y: 30, w: 200, h: 140, name: r.living, size: "5.0 × 3.5 m" },
    { x: 220, y: 30, w: 160, h: 140, name: r.bedroom1, size: "4.0 × 3.5 m" },
    { x: 20, y: 170, w: 140, h: 120, name: r.kitchen, size: "3.5 × 3.0 m" },
    { x: 160, y: 170, w: 80, h: 120, name: r.bath, size: "2.0 × 3.0 m" },
    { x: 240, y: 170, w: 140, h: 120, name: r.bedroom2, size: "3.5 × 3.0 m" },
  ];
  const nameSize = lang === "ta" ? 10.5 : 12;
  return (
    <Figure caption={t.planCaption}>
      <svg viewBox="0 0 400 304" role="img" aria-label={t.planAria} className="w-full bg-surface">
        <path d="M20 16 H380 M20 10 V22 M380 10 V22" stroke="#a84a12" fill="none" />
        <rect x="172" y="8" width="56" height="16" fill="#f7f8f7" />
        <text x="200" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#a84a12">9.0 m</text>
        {rooms.map((room) => (
          <g key={room.name}>
            <rect x={room.x} y={room.y} width={room.w} height={room.h} fill="#ffffff" stroke="#173d32" strokeWidth="4" />
            <text x={room.x + room.w / 2} y={room.y + room.h / 2 - 3} textAnchor="middle" fontSize={nameSize} fontWeight="700" fill="#17201d">{room.name}</text>
            <text x={room.x + room.w / 2} y={room.y + room.h / 2 + 14} textAnchor="middle" fontSize="10" fill="#5f6a66">{room.size}</text>
          </g>
        ))}
        <path d="M45 255 V145 H355 V255" fill="none" stroke="#f07832" strokeWidth="2.5" strokeDasharray="6 6" />
      </svg>
    </Figure>
  );
}

export function QuoteSample({ t }: { t: IllustrationText }) {
  const q = t.quote;
  const values = [
    ["8 m³", "6,000", "48,000"],
    ["12 m³", "7,000", "84,000"],
    ["120 m²", "250", "30,000"],
    ["60 m²", "900", "54,000"],
  ];
  return (
    <Figure caption={t.quoteCaption} className="max-w-lg">
      <div className="p-4 sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b-2 border-brand pb-4">
          <div>
            <p className="font-bold text-brand">{q.estimate}</p>
            <p className="text-[13px] text-muted">{q.sample}</p>
          </div>
          <p className="text-[13px] text-muted">{q.amounts}</p>
        </div>
        <table className="mt-3 w-full text-[13px] sm:text-sm">
          <thead>
            <tr className="text-left text-muted">
              <th className="py-2 font-medium">{q.item}</th>
              <th className="py-2 text-right font-medium">{q.qty}</th>
              <th className="py-2 text-right font-medium">{q.rate}</th>
              <th className="py-2 text-right font-medium">{q.amount}</th>
            </tr>
          </thead>
          <tbody>
            {q.rows.map((item, i) => (
              <tr key={item} className="border-t border-border">
                <td className="py-2.5">{item}</td>
                <td className="py-2.5 text-right">{values[i]![0]}</td>
                <td className="py-2.5 text-right">{values[i]![1]}</td>
                <td className="py-2.5 text-right font-medium">{values[i]![2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-2 flex justify-between rounded-button bg-primary-light px-4 py-3 font-bold">
          <span>{q.total}</span>
          <span>₹2,16,000</span>
        </div>
      </div>
    </Figure>
  );
}
