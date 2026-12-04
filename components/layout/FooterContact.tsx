"use client";

import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ContactForm } from "@/components/shared/ContactForm";
import { siteConfig } from "@/lib/constants";

/** Contact form shown in the footer of every page except the dedicated contact page. */
export function FooterContact() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  return (
    <section id="footer-contact" aria-labelledby="footer-contact-title" className="mb-14 grid items-start gap-10 border-b border-white/15 pb-14 lg:grid-cols-[1fr_1.5fr]">
      <div>
        <h2 id="footer-contact-title" className="text-h2 font-bold text-balance">Get in touch</h2>
        <p className="mt-4 max-w-md text-lg text-white/80">Questions, bugs or ideas? Send us a message and we will get back to you by email.</p>
        <a href={`mailto:${siteConfig.supportEmail}`} className="mt-6 inline-flex min-h-11 items-center gap-3 font-medium text-white">
          <span className="grid size-11 place-items-center rounded-button bg-white/10"><Mail aria-hidden className="size-5" /></span>
          <span className="break-all underline underline-offset-4">{siteConfig.supportEmail}</span>
        </a>
        <p className="mt-4">
          <Link href="/contact" className="inline-flex min-h-11 items-center gap-1.5 font-medium text-accent-soft underline underline-offset-4">
            Open the contact page <ArrowRight aria-hidden className="size-4" />
          </Link>
        </p>
      </div>
      <div className="rounded-hero border border-white/10 bg-white/[0.04] p-6 sm:p-10">
        <h3 className="text-h3 font-bold">Send us a message</h3>
        <p className="mt-2 mb-8 text-white/75">Fill out the form below and we will reply by email.</p>
        <ContactForm />
      </div>
    </section>
  );
}
