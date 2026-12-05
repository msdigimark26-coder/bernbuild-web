import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Logo({ lang, onDark = false }: { lang: Locale; onDark?: boolean }) {
  return (
    <Link href={localePath(lang, "/")} className="flex min-h-11 items-center gap-2.5">
      <Image src="/logo/app-icon.png" alt="" width={36} height={36} />
      <span className={cn("text-lg font-bold", onDark ? "text-white" : "text-brand")}>{siteConfig.name}</span>
    </Link>
  );
}
