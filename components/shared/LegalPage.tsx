import Link from "next/link";
import type { ReactNode } from "react";
import { legal, siteConfig } from "@/lib/constants";
import { Container } from "./Section";

const policies = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Content Rights Policy", href: "/content-rights" },
];

export interface LegalSection {
  heading: string;
  body: ReactNode;
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <Container className="max-w-3xl py-14 sm:py-20">
      <h1 className="text-h1 font-bold">{title}</h1>
      <p className="mt-3 text-sm text-muted">Last updated: {legal.updated}</p>
      <p className="mt-4 rounded-button border border-accent p-4 text-sm">
        <strong>Draft.</strong> This text is awaiting legal review and may change before launch.
      </p>
      <p className="mt-6 text-muted">{intro}</p>
      {sections.map((section, i) => (
        <section key={section.heading} className="mt-10">
          <h2 className="text-h3 font-bold">
            {i + 1}. {section.heading}
          </h2>
          <div className="mt-3 space-y-3 text-muted">{section.body}</div>
        </section>
      ))}
      <section className="mt-10 rounded-card border border-border bg-surface p-6">
        <h2 className="text-h3 font-bold">Contact and grievances</h2>
        <div className="mt-3 space-y-1 text-muted">
          {legal.name && <p>{legal.name}</p>}
          {legal.address && <p>{legal.address}</p>}
          {legal.grievanceOfficer && <p>Grievance Officer: {legal.grievanceOfficer}</p>}
          <p>
            Email:{" "}
            <a href={`mailto:${siteConfig.supportEmail}`} className="break-all text-primary underline">{siteConfig.supportEmail}</a>
          </p>
          <p>Put “Grievance” in the subject line for a complaint, with enough detail for us to find and check the issue.</p>
        </div>
      </section>
      <nav aria-label="Other policies" className="mt-8 flex flex-wrap gap-x-6">
        {policies.map((p) => (
          <Link key={p.href} href={p.href} className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4">
            {p.label}
          </Link>
        ))}
      </nav>
    </Container>
  );
}
