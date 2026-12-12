import { Mail, MessageSquareText, Smartphone } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/shared/ContactForm";
import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/shared/Section";
import { getDictionary } from "@/dictionaries";
import { siteConfig } from "@/lib/constants";
import { contactLimits } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export function contactMetadata(lang: Locale): Metadata {
  const t = getDictionary(lang);
  return pageMetadata({ lang, title: t.contact.metaTitle, description: t.contact.metaDescription, path: "/contact" });
}

const tipIcons = [Smartphone, MessageSquareText];

export async function ContactPage({ lang, searchParams }: { lang: Locale; searchParams: Promise<{ subject?: string | string[] }> }) {
  const t = getDictionary(lang);
  const c = t.contact;
  const { subject } = await searchParams;
  const defaultSubject = typeof subject === "string" ? subject.slice(0, contactLimits.subject) : "";
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.heroTitle} description={c.heroText} />
      <Section tone="surface">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 className="text-h3 font-bold">{c.getInTouch}</h2>
            <p className="mt-3 text-muted">{c.getInTouchText}</p>
            <a href={`mailto:${siteConfig.supportEmail}`} className="group mt-6 inline-flex min-h-11 items-center gap-3 font-medium text-brand">
              <span className="icon-tile size-12 transition-transform group-hover:scale-110"><Mail aria-hidden className="size-5" /></span>
              <span className="break-all underline underline-offset-4">{siteConfig.supportEmail}</span>
            </a>
            <ul className="mt-10 grid gap-4">
              {c.tips.map((tip, i) => {
                const Icon = tipIcons[i] ?? MessageSquareText;
                return (
                  <li key={tip.title} className="card-lift flex gap-4 rounded-card border border-border bg-background p-5 shadow-card">
                    <span className="icon-tile-soft size-11 shrink-0"><Icon aria-hidden className="size-5" /></span>
                    <div>
                      <h3 className="font-semibold">{tip.title}</h3>
                      <p className="mt-1 text-muted">{tip.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="bg-hero relative overflow-hidden rounded-hero p-6 text-white shadow-raised ring-1 ring-white/10 sm:p-10">
            <h2 className="text-h3 font-bold">{c.form.title}</h2>
            <p className="mt-2 mb-8 text-white/75">{c.form.text}</p>
            <ContactForm t={c.form} defaultSubject={defaultSubject} />
          </div>
        </div>
      </Section>
    </>
  );
}
