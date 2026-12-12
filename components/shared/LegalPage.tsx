import Link from "next/link";
import type { Dictionary } from "@/dictionaries";
import type { LegalDoc } from "@/dictionaries/types";
import { legal, siteConfig } from "@/lib/constants";
import { fmt, localePath, type Locale } from "@/lib/i18n";
import { richText } from "@/lib/rich";
import { Container } from "./Section";

export function LegalPage({
  doc,
  path,
  t,
  lang,
  showDraftNotice = true,
}: {
  doc: LegalDoc;
  path: string;
  t: Dictionary;
  lang: Locale;
  showDraftNotice?: boolean;
}) {
  const l = t.legal;
  const values = {
    email: siteConfig.supportEmail,
    analytics: siteConfig.gaId ? l.analyticsOn : l.analyticsOff,
    courts: legal.courtCity ? fmt(l.courtsCity, { city: legal.courtCity }) : l.courtsIndia,
    estimates: t.disclaimers.estimates,
    sensors: t.disclaimers.sensors,
    compass: t.disclaimers.compass,
    walkPlan: t.disclaimers.walkPlan,
  };
  const updatedDate = doc.updated ?? doc.effectiveDate;
  const metadata = doc.version
    ? [
        fmt(l.policyVersion, { version: doc.version }),
        ...(doc.effectiveDate ? [fmt(l.effectiveDate, { date: doc.effectiveDate })] : []),
        ...(updatedDate ? [fmt(l.lastUpdated, { date: updatedDate })] : []),
      ].join(" · ")
    : fmt(l.lastUpdated, { date: doc.updated ?? l.updated });
  const policies = [
    { label: l.policyNames.privacy, path: "/privacy" },
    { label: l.policyNames.terms, path: "/terms" },
    { label: l.policyNames.contentRights, path: "/content-rights" },
  ];

  return (
    <Container className="max-w-3xl py-14 sm:py-20">
      <h1 className="text-h1 font-extrabold text-balance">{doc.title}</h1>
      <p className="chip mt-5 border border-border bg-surface text-muted">{metadata}</p>
      {showDraftNotice && (
        <p className="mt-4 rounded-button border border-accent p-4 text-sm">
          <strong>{l.draftLabel}</strong> {l.draftText}
        </p>
      )}
      {l.translationNote && (
        <p className="mt-3 rounded-button bg-surface p-4 text-sm text-muted">
          {l.translationNote}{" "}
          <Link href={localePath("en", path)} hrefLang="en" className="font-medium text-brand underline">
            {l.readOriginal}
          </Link>
        </p>
      )}
      <p className="mt-8 border-l-4 border-accent pl-5 text-lg leading-relaxed text-muted">{doc.intro}</p>
      {doc.sections.map((section, i) => (
        <section key={section.heading} className="mt-12 scroll-mt-28">
          <h2 className="text-h3 flex items-baseline gap-3 font-bold">
            <span className="grid size-9 shrink-0 translate-y-1 place-items-center rounded-full bg-primary-light text-sm font-extrabold text-brand">{i + 1}.</span>
            <span>{section.heading}</span>
          </h2>
          <div className="mt-4 space-y-3 pl-12 leading-relaxed text-muted">
            {section.blocks.map((block, j) =>
              "list" in block ? (
                <ul key={j} className="list-disc space-y-1.5 pl-5">
                  {block.list.map((item, k) => (
                    <li key={k}>{richText(item, lang, values)}</li>
                  ))}
                </ul>
              ) : (
                <p key={j} className="break-words">{richText(block.p, lang, values)}</p>
              ),
            )}
          </div>
        </section>
      ))}
      <section className="bg-wash mt-14 rounded-card border border-border bg-surface p-7 shadow-card">
        <h2 className="text-h3 font-bold">{l.contactTitle}</h2>
        <div className="mt-3 space-y-1 text-muted">
          {legal.name && <p>{legal.name}</p>}
          {legal.address && <p>{legal.address}</p>}
          {legal.grievanceOfficer && <p>{fmt(l.grievanceOfficer, { name: legal.grievanceOfficer })}</p>}
          <p>
            {l.emailLabel}{" "}
            <a href={`mailto:${siteConfig.supportEmail}`} className="break-all text-brand underline">{siteConfig.supportEmail}</a>
          </p>
          <p>{l.grievanceHint}</p>
        </div>
      </section>
      <nav aria-label={l.otherPolicies} className="mt-8 flex flex-wrap gap-3">
        {policies.map((p) => (
          <Link key={p.path} href={localePath(lang, p.path)} className="inline-flex min-h-11 items-center rounded-full border border-border bg-background px-4 font-medium text-brand transition-[transform,background-color,border-color] duration-200 hover:border-brand/40 hover:bg-primary-light active:scale-95">
            {p.label}
          </Link>
        ))}
      </nav>
    </Container>
  );
}
