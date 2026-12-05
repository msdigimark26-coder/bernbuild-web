import Link from "next/link";
import { Container } from "@/components/shared/Section";
import { Button } from "@/components/ui/button";
import { smallText } from "@/dictionaries/small";
import { localePath, type Locale } from "@/lib/i18n";

export function NotFoundView({ lang }: { lang: Locale }) {
  const t = smallText[lang].notFound;
  return (
    <Container className="py-24 text-center">
      <h1 className="text-h1 font-bold">{t.title}</h1>
      <p className="mt-4 text-muted">{t.text}</p>
      <Button asChild className="mt-8">
        <Link href={localePath(lang, "/")}>{t.back}</Link>
      </Button>
    </Container>
  );
}
