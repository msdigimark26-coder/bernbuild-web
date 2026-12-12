import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Logo({ lang, onDark = false }: { lang: Locale; onDark?: boolean }) {
  return (
    <Link href={localePath(lang, "/")} className="group flex min-h-11 items-center gap-2.5">
      <Image
        src="/logo/app-icon.png"
        alt=""
        width={36}
        height={36}
        draggable={false}
        className="rounded-[0.6rem] shadow-[0_4px_12px_-4px_rgb(13_40_33/0.5)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transition-none"
      />
      <span className={cn("text-lg font-extrabold tracking-tight", onDark ? "text-white" : "text-brand")}>{siteConfig.name}</span>
    </Link>
  );
}
