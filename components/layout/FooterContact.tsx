"use client";

import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ContactForm } from "@/components/shared/ContactForm";
import type { Dictionary } from "@/dictionaries";
import { siteConfig } from "@/lib/constants";
import { localePath, splitLocale, type Locale } from "@/lib/i18n";

/** Contact form shown in the footer of every page except the dedicated contact page. */
export function FooterContact({ lang, t }: { lang: Locale; t: Dictionary["contact"] }) {
  const pathname = usePathname();
  if (splitLocale(pathname ?? "/").path === "/contact") return null;

  return (
    <section id="footer-contact" aria-labelledby="footer-contact-title" className="mb-14 grid items-start gap-10 border-b border-white/15 pb-14 lg:grid-cols-[1fr_1.5fr]">
      <div>
        <h2 id="footer-contact-title" className="text-h2 font-bold text-balance">{t.footerTitle}</h2>
        <p className="mt-4 max-w-md text-lg text-white/80">{t.footerText}</p>
        <a href={`mailto:${siteConfig.supportEmail}`} className="group mt-8 inline-flex min-h-11 items-center gap-3 font-medium text-white">
          <span className="grid size-12 place-items-center rounded-full bg-accent text-primary-dark shadow-glow transition-transform group-hover:scale-110"><Mail aria-hidden className="size-5" /></span>
          <span className="break-all underline underline-offset-4">{siteConfig.supportEmail}</span>
        </a>
        <p className="mt-4">
          <Link href={localePath(lang, "/contact")} className="group inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent-soft underline-offset-4 hover:underline">
            {t.openPage} <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </p>
      </div>
      <div className="rounded-hero border border-white/10 bg-linear-to-b from-white/[0.07] to-white/[0.02] p-6 shadow-raised backdrop-blur-sm sm:p-10">
        <h3 className="text-h3 font-bold">{t.form.title}</h3>
        <p className="mt-2 mb-8 text-white/75">{t.form.text}</p>
        <ContactForm t={t.form} />
      </div>
    </section>
  );
}
