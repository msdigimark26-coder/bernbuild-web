"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { contactForm, siteConfig } from "@/lib/constants";
import { contactLimits, parseContact, type ContactErrors, type ContactInput } from "@/lib/contact";
import { cn } from "@/lib/utils";

type Status = { state: "idle" | "sending" | "success" } | { state: "error"; mailto: string };

const fields: { name: keyof ContactInput; label: string; placeholder: string; type?: string; autoComplete?: string; wide?: boolean }[] = [
  { name: "name", label: "Name", placeholder: "Your full name", autoComplete: "name" },
  { name: "email", label: "Email", placeholder: "you@example.com", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject", placeholder: "How can we help?", wide: true },
  { name: "message", label: "Message", placeholder: "Tell us what you need. For a problem, include your phone model and app version.", wide: true },
];

// Dark-card styling for the form fields.
const darkField =
  "rounded-2xl border-white/15 bg-black/25 px-5 text-white placeholder:text-white/55 aria-invalid:border-red-400";

export function ContactForm({ defaultSubject = "" }: { defaultSubject?: string }) {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const raw = Object.fromEntries(new FormData(form));
    const { data, errors: found, valid } = parseContact(raw);
    setErrors(found);
    if (!valid) {
      setStatus({ state: "idle" });
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }

    const mailto = `mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(`${data.message}\n\n${data.name}`)}`;
    setStatus({ state: "sending" });
    try {
      const response = await fetch(contactForm.url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        // "_gotcha" is Formspree's spam trap: people leave it empty, bots fill it in.
        body: JSON.stringify({ ...data, _gotcha: raw._gotcha ?? "" }),
      });
      if (response.ok) {
        form.reset();
        setStatus({ state: "success" });
        return;
      }
      setStatus({ state: "error", mailto });
    } catch {
      setStatus({ state: "error", mailto });
    }
  }

  return (
    // method and action keep the form working through Formspree's own page if scripts fail to load.
    <form method="post" action={contactForm.url} onSubmit={handleSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
      {fields.map(({ name, label, placeholder, type = "text", autoComplete, wide }) => {
        const error = errors[name];
        const shared = {
          id: name,
          name,
          required: true,
          placeholder,
          maxLength: contactLimits[name],
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `${name}-error` : undefined,
        };
        return (
          <div key={name} className={cn(wide && "sm:col-span-2")}>
            <label htmlFor={name} className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/75">{label}</label>
            {name === "message" ? (
              <Textarea {...shared} className={cn(darkField, "min-h-44 py-4")} />
            ) : (
              <Input {...shared} type={type} autoComplete={autoComplete} defaultValue={name === "subject" ? defaultSubject : undefined} className={cn(darkField, "min-h-14")} />
            )}
            {error && <p id={`${name}-error`} className="mt-2 text-sm text-red-300">{error}</p>}
          </div>
        );
      })}
      {/* Spam trap: hidden from people. */}
      <div aria-hidden className="hidden">
        <label htmlFor="_gotcha">Leave this empty</label>
        <input id="_gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" variant="accent" size="lg" disabled={status.state === "sending"} className="min-h-14 w-full text-base">
          {status.state === "sending" ? "Sending…" : "Send Message"}
          <Send aria-hidden className="size-5" />
        </Button>
        <p className="mt-4 text-center text-[13px] text-white/70">
          Your message is delivered by Formspree and used only to reply to you.
        </p>
        <div aria-live="polite" className="mt-4">
          {status.state === "success" && (
            <p className="rounded-2xl bg-white/10 p-4 text-center font-medium text-white">Thank you. Your message has been sent.</p>
          )}
          {status.state === "error" && (
            <p className="rounded-2xl border border-red-300/60 p-4 text-sm text-white">
              We could not send your message. Please try again, or{" "}
              <a href={status.mailto} className="font-semibold underline">email us</a> at {siteConfig.supportEmail}.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
