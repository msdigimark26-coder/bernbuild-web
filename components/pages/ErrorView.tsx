"use client";

import { Container } from "@/components/shared/Section";
import { Button } from "@/components/ui/button";
import { smallText } from "@/dictionaries/small";
import type { Locale } from "@/lib/i18n";

export function ErrorView({ lang, reset }: { lang: Locale; reset: () => void }) {
  const t = smallText[lang].error;
  return (
    <Container className="py-24 text-center">
      <h1 className="text-h1 font-bold">{t.title}</h1>
      <p className="mt-4 text-muted">{t.text}</p>
      <Button className="mt-8" onClick={reset}>{t.retry}</Button>
    </Container>
  );
}
