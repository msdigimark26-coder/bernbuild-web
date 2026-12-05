"use client";

import * as Primitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import type { Faq } from "@/dictionaries/types";

export function FaqAccordion({ items }: { items: Faq[] }) {
  return (
    <Primitive.Root type="single" collapsible className="divide-y divide-border rounded-card border border-border bg-background">
      {items.map((item) => (
        <Primitive.Item key={item.question} value={item.question} className="px-5 sm:px-6">
          <Primitive.Header>
            <Primitive.Trigger className="group flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left font-semibold">
              {item.question}
              <ChevronDown aria-hidden className="size-5 shrink-0 text-muted transition-transform group-data-[state=open]:rotate-180" />
            </Primitive.Trigger>
          </Primitive.Header>
          {/* forceMount keeps answers in the HTML for search engines. */}
          <Primitive.Content forceMount className="pb-5 text-muted data-[state=closed]:hidden">
            {item.answer}
          </Primitive.Content>
        </Primitive.Item>
      ))}
    </Primitive.Root>
  );
}
