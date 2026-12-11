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
      <h1 className="text-h1 font-bold">{doc.title}</h1>
      <p className="mt-3 text-sm text-muted">{metadata}</p>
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
      <p className="mt-6 text-muted">{doc.intro}</p>
      {doc.sections.map((section, i) => (
        <section key={section.heading} className="mt-10">
          <h2 className="text-h3 font-bold">
            {i + 1}. {section.heading}
          </h2>
          <div className="mt-3 space-y-3 text-muted">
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
      <section className="mt-10 rounded-card border border-border bg-surface p-6">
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
      <nav aria-label={l.otherPolicies} className="mt-8 flex flex-wrap gap-x-6">
        {policies.map((p) => (
          <Link key={p.path} href={localePath(lang, p.path)} className="inline-flex min-h-11 items-center font-medium text-brand underline underline-offset-4">
            {p.label}
          </Link>
        ))}
      </nav>
    </Container>
  );
}
