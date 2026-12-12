"use client";

import { CircleCheck, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import type { Dictionary } from "@/dictionaries";
import { contactForm, siteConfig } from "@/lib/constants";
import { contactLimits, parseContact, type ContactErrors, type ContactInput } from "@/lib/contact";
import { fmt } from "@/lib/i18n";
import { fmtNodes } from "@/lib/rich";
import { cn } from "@/lib/utils";

type Status = { state: "idle" | "sending" | "success" } | { state: "error"; mailto: string };
type FormText = Dictionary["contact"]["form"];

const fields: { name: keyof ContactInput; type?: string; autoComplete?: string; wide?: boolean }[] = [
  { name: "name", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "subject", wide: true },
  { name: "message", wide: true },
];

// Dark-card styling for the form fields.
const darkField =
  "rounded-2xl border-white/15 bg-black/25 px-5 text-white placeholder:text-white/55 hover:border-white/35 focus:border-accent-soft focus:shadow-[0_0_0_4px_rgb(240_120_50/0.25)] aria-invalid:border-red-400";

export function ContactForm({ t, defaultSubject = "" }: { t: FormText; defaultSubject?: string }) {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const errorText = (name: keyof ContactInput) => {
    const code = errors[name];
    if (!code) return null;
    return code === "tooLong" ? fmt(t.errors.tooLong, { n: contactLimits[name] }) : t.errors[name];
  };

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
      {fields.map(({ name, type = "text", autoComplete, wide }) => {
        const error = errorText(name);
        const shared = {
          id: name,
          name,
          required: true,
          placeholder: t.fields[name].placeholder,
          maxLength: contactLimits[name],
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `${name}-error` : undefined,
        };
        return (
          <div key={name} className={cn(wide && "sm:col-span-2")}>
            <label htmlFor={name} className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/75">{t.fields[name].label}</label>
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
        <label htmlFor="_gotcha">{t.trap}</label>
        <input id="_gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" variant="accent" size="lg" loading={status.state === "sending"} className="min-h-14 w-full text-base">
          {status.state === "sending" ? t.sending : t.send}
          {status.state !== "sending" && <Send aria-hidden className="size-5" />}
        </Button>
        <p className="mt-4 text-center text-[13px] text-white/70">{t.note}</p>
        <div aria-live="polite" className="mt-4">
          {status.state === "success" && (
            <p className="flex items-center justify-center gap-2.5 rounded-2xl border border-mint/40 bg-mint/10 p-4 text-center font-medium text-white">
              <CircleCheck aria-hidden className="size-5 shrink-0 text-mint" />
              {t.success}
            </p>
          )}
          {status.state === "error" && (
            <p className="rounded-2xl border border-red-300/60 p-4 text-sm text-white">
              {fmtNodes(t.error, {
                link: (
                  <a href={status.mailto} className="font-semibold underline">
                    {t.emailUs}
                  </a>
                ),
                email: siteConfig.supportEmail,
              })}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
