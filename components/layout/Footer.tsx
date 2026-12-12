import Link from "next/link";
import { PoweredBy } from "@/components/shared/PoweredBy";
import { Container } from "@/components/shared/Section";
import type { Dictionary } from "@/dictionaries";
import { footerNav } from "@/data/navigation";
import { siteConfig } from "@/lib/constants";
import type { Locale } from "@/lib/i18n";
import { FooterContact } from "./FooterContact";
import { Logo } from "./Logo";

export function Footer({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <footer className="relative overflow-hidden bg-primary-dark text-white">
      <span aria-hidden className="pointer-events-none absolute -top-40 right-[-10rem] size-[30rem] rounded-full bg-mint/10 blur-3xl" />
      <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent/60 to-transparent" />
      <Container className="relative pt-20 pb-28">
        <FooterContact lang={lang} t={t.contact} />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Logo lang={lang} onDark />
            <p className="mt-3 text-white/75">{t.meta.tagline}</p>
            <a href={`mailto:${siteConfig.supportEmail}`} className="mt-3 inline-flex min-h-11 items-center break-all text-sm underline underline-offset-4">
              {siteConfig.supportEmail}
            </a>
            {siteConfig.socials.length > 0 && (
              <ul className="flex flex-wrap gap-4">
                {siteConfig.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm hover:underline">{s.label}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {footerNav(lang, t).map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-accent-soft">{group.title}</p>
              <ul className="mt-3">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="group inline-flex min-h-11 items-center gap-1.5 text-white/80 transition-colors hover:text-white"><span aria-hidden className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-3" />{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 border-t border-white/15 pt-6 text-[13px] text-white/70">
          <p>{t.disclaimers.estimates}</p>
          <div className="mt-2 flex flex-col gap-x-6 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {siteConfig.name}</p>
            <PoweredBy location="footer" template={t.poweredBy.template} opensLabel={t.common.opensNewTab} className="text-white/90 hover:text-white" />
          </div>
        </div>
      </Container>
    </footer>
  );
}
