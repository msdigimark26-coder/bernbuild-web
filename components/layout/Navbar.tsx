import { DownloadButton } from "@/components/shared/DownloadButton";
import { LangSwitch } from "@/components/shared/LangSwitch";
import { Container } from "@/components/shared/Section";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import type { Dictionary } from "@/dictionaries";
import { mobileNav, primaryNav } from "@/data/navigation";
import type { Locale } from "@/lib/i18n";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function Navbar({ lang, t }: { lang: Locale; t: Dictionary }) {
  const theme = { toDark: t.nav.themeToDark, toLight: t.nav.themeToLight, dark: t.nav.themeDark, light: t.nav.themeLight };
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <Container className="flex h-18 items-center justify-between gap-3">
        <div className="shrink-0">
          <Logo lang={lang} />
        </div>
        <nav aria-label={t.nav.primary} className="hidden lg:block">
          <NavLinks items={primaryNav(lang, t)} />
        </nav>
        <div className="flex items-center gap-2">
          <LangSwitch lang={lang} label={t.nav.switchLanguage} shortLabel={t.nav.switchLanguageShort} ariaLabel={t.nav.switchLanguageLabel} />
          <ThemeToggle labels={theme} className="hidden sm:inline-flex" />
          <DownloadButton label={t.nav.download} lang={lang} location="navbar" className="hidden sm:inline-flex" />
          <MobileMenu
            items={mobileNav(lang, t)}
            lang={lang}
            t={{ menu: t.nav.menu, open: t.nav.openMenu, close: t.nav.closeMenu, navLabel: t.nav.mobile, download: t.nav.download, theme }}
          />
        </div>
      </Container>
    </header>
  );
}
