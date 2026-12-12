"use client";

import * as Primitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import type { Faq } from "@/dictionaries/types";

export function FaqAccordion({ items }: { items: Faq[] }) {
  return (
    <Primitive.Root type="single" collapsible className="grid gap-3">
      {items.map((item) => (
        <Primitive.Item
          key={item.question}
          value={item.question}
          className="rounded-card border border-border bg-background px-5 shadow-card transition-[border-color,box-shadow] duration-300 hover:border-brand/30 data-[state=open]:border-brand/40 data-[state=open]:shadow-hover sm:px-7"
        >
          <Primitive.Header>
            <Primitive.Trigger className="group flex min-h-16 w-full items-center justify-between gap-4 py-5 text-left font-semibold sm:text-lg">
              {item.question}
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary-light text-brand transition-[transform,background-color,color] duration-300 group-hover:bg-primary group-hover:text-white group-data-[state=open]:rotate-45 group-data-[state=open]:bg-accent group-data-[state=open]:text-primary-dark motion-reduce:transition-none">
                <Plus aria-hidden className="size-4" />
              </span>
            </Primitive.Trigger>
          </Primitive.Header>
          {/* forceMount keeps answers in the HTML for search engines. */}
          <Primitive.Content forceMount className="pb-6 leading-relaxed text-muted data-[state=closed]:hidden">
            {item.answer}
          </Primitive.Content>
        </Primitive.Item>
      ))}
    </Primitive.Root>
  );
}
