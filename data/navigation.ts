import type { Dictionary } from "@/dictionaries";
import { localePath, type Locale } from "@/lib/i18n";
import type { NavItem } from "@/types/navigation";

export function primaryNav(lang: Locale, t: Dictionary): NavItem[] {
  return [
    { label: t.nav.home, href: localePath(lang, "/") },
    { label: t.nav.features, href: localePath(lang, "/features") },
    { label: t.nav.pricing, href: localePath(lang, "/pricing") },
    { label: t.nav.about, href: localePath(lang, "/about") },
  ];
}

export function mobileNav(lang: Locale, t: Dictionary): NavItem[] {
  const items = primaryNav(lang, t);
  return [...items.slice(0, 2), { label: t.nav.calculators, href: localePath(lang, "/calculators") }, ...items.slice(2)];
}

export function footerNav(lang: Locale, t: Dictionary): { title: string; items: NavItem[] }[] {
  const p = (path: string) => localePath(lang, path);
  return [
    {
      title: t.footer.product,
      items: [
        { label: t.nav.features, href: p("/features") },
        { label: t.nav.calculators, href: p("/calculators") },
        { label: t.nav.pricing, href: p("/pricing") },
      ],
    },
    {
      title: t.footer.company,
      items: [
        { label: t.nav.about, href: p("/about") },
        { label: t.nav.contact, href: p("/contact") },
      ],
    },
    {
      title: t.footer.legal,
      items: [
        { label: t.footer.privacy, href: p("/privacy") },
        { label: t.footer.terms, href: p("/terms") },
        { label: t.footer.contentRights, href: p("/content-rights") },
        { label: t.footer.deleteAccount, href: p("/delete-account") },
      ],
    },
  ];
}
