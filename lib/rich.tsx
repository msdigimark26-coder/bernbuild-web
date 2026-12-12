import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { localePath, type Locale } from "./i18n";

/** Replaces {name} placeholders with React nodes, keeping the surrounding text. */
export function fmtNodes(template: string, values: Record<string, ReactNode>): ReactNode[] {
  return template.split(/(\{\w+\})/g).map((part, i) => {
    const key = /^\{(\w+)\}$/.exec(part)?.[1];
    return <Fragment key={i}>{key && key in values ? values[key] : part}</Fragment>;
  });
}

/** Renders policy text: {placeholders} become values, [text](/path) becomes a link in the current language. */
export function richText(text: string, lang: Locale, values: Record<string, string>): ReactNode[] {
  const filled = text.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
  return filled.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (!link) return <Fragment key={i}>{part}</Fragment>;
    const href = /^https:\/\//i.test(link[2]!) ? link[2]! : localePath(lang, link[2]!);
    return (
      <Link key={i} href={href} className="text-brand underline">
        {link[1]}
      </Link>
    );
  });
}
