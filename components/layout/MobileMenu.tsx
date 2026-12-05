"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { DownloadButton } from "@/components/shared/DownloadButton";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types/navigation";

export interface MobileMenuText {
  menu: string;
  open: string;
  close: string;
  navLabel: string;
  download: string;
  theme: { toDark: string; toLight: string; dark: string; light: string };
}

export function MobileMenu({ items, lang, t }: { items: NavItem[]; lang: Locale; t: MobileMenuText }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="grid size-11 place-items-center rounded-button border border-border text-foreground lg:hidden" aria-label={t.open}>
        <Menu aria-hidden className="size-5" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-primary-dark/50" />
        <Dialog.Content aria-describedby={undefined} lang={lang} className="fixed inset-y-0 right-0 z-50 flex w-[min(20rem,88vw)] flex-col overflow-y-auto bg-background p-5 text-foreground shadow-raised">
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-bold">{t.menu}</Dialog.Title>
            <Dialog.Close className="grid size-11 place-items-center rounded-button border border-border" aria-label={t.close}>
              <X aria-hidden className="size-5" />
            </Dialog.Close>
          </div>
          <nav aria-label={t.navLabel} className="mt-4 flex flex-col">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn("flex min-h-12 items-center rounded-button px-3 text-base font-medium", pathname === item.href ? "bg-primary-light text-brand" : "hover:bg-surface")}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle labels={t.theme} showLabel className="mt-4" />
          <DownloadButton label={t.download} lang={lang} location="mobile_menu" size="lg" className="mt-4" onNavigate={close} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
