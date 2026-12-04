import Link from "next/link";
import { Container } from "@/components/shared/Section";
import { footerNav } from "@/data/navigation";
import { disclaimers, siteConfig } from "@/lib/constants";
import { PoweredBy } from "@/components/shared/PoweredBy";
import { FooterContact } from "./FooterContact";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <Container className="py-14">
        <FooterContact />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Logo onDark />
            <p className="mt-3 text-white/75">{siteConfig.tagline}</p>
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
          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <p className="text-sm font-semibold uppercase tracking-wider text-white/65">{group.title}</p>
              <ul className="mt-3">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="inline-flex min-h-11 items-center text-white/85 hover:text-white hover:underline">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 border-t border-white/15 pt-6 text-[13px] text-white/70">
          <p>{disclaimers.estimates}</p>
          <div className="mt-2 flex flex-col gap-x-6 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {siteConfig.name}</p>
            <PoweredBy location="footer" className="text-white/90 hover:text-white" />
          </div>
        </div>
      </Container>
    </footer>
  );
}
