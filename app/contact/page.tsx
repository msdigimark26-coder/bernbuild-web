import { Mail, MessageSquareText, Smartphone } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/shared/ContactForm";
import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/shared/Section";
import { siteConfig } from "@/lib/constants";
import { contactLimits } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Support | BernBuild",
  description: "Ask a question, report a bug or send feedback about the BernBuild app.",
  path: "/contact",
});

const tips = [
  { icon: Smartphone, title: "Reporting a problem?", text: "Include your phone model, Android version and what you were doing." },
  { icon: MessageSquareText, title: "Feedback and ideas", text: "Tell us which calculator or tool you would like to see next." },
];

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ subject?: string | string[] }> }) {
  const { subject } = await searchParams;
  const defaultSubject = typeof subject === "string" ? subject.slice(0, contactLimits.subject) : "";
  return (
    <>
      <PageHero eyebrow="Contact" title="Questions, bugs and feedback" description="Send us a message and we will get back to you by email." />
      <Section tone="surface">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 className="text-h3 font-bold">Get in touch</h2>
            <p className="mt-3 text-muted">Use the form, or write to us directly.</p>
            <a href={`mailto:${siteConfig.supportEmail}`} className="mt-5 inline-flex min-h-11 items-center gap-3 font-medium text-primary">
              <span className="grid size-11 place-items-center rounded-button bg-primary text-white"><Mail aria-hidden className="size-5" /></span>
              <span className="break-all underline underline-offset-4">{siteConfig.supportEmail}</span>
            </a>
            <ul className="mt-8 space-y-6">
              {tips.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-button bg-primary-light text-primary"><Icon aria-hidden className="size-5" /></span>
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1 text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-hero border border-white/10 bg-primary-dark p-6 text-white shadow-raised sm:p-10">
            <h2 className="text-h3 font-bold">Send us a message</h2>
            <p className="mt-2 mb-8 text-white/75">Fill out the form below and we will reply by email.</p>
            <ContactForm defaultSubject={defaultSubject} />
          </div>
        </div>
      </Section>
    </>
  );
}
