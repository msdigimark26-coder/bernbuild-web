import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { LoaderCircle } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/*
 * Every button: pill shape, lifts slightly on hover, presses in on click,
 * and nudges a trailing arrow icon forward. Motion is dropped for "reduce motion".
 */
export const buttonVariants = cva(
  [
    "group/btn inline-flex select-none items-center justify-center gap-2 rounded-full text-center font-semibold",
    "transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-[var(--ease-spring)]",
    "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]",
    "motion-reduce:transform-none motion-reduce:transition-colors",
    "disabled:pointer-events-none disabled:opacity-60 aria-busy:cursor-progress",
    "[&_svg]:size-4 [&_svg]:shrink-0 [&_svg:last-child:not(:first-child)]:transition-transform [&_svg:last-child:not(:first-child)]:duration-200",
    "hover:[&_svg:last-child:not(:first-child)]:translate-x-0.5",
  ],
  {
    variants: {
      variant: {
        accent: "btn-shine bg-accent text-primary-dark shadow-[0_1px_0_rgb(255_255_255/0.35)_inset] hover:bg-accent-soft hover:shadow-glow",
        primary: "bg-primary text-white shadow-[0_1px_0_rgb(255_255_255/0.15)_inset] hover:bg-primary-dark hover:shadow-hover",
        outline: "border border-border bg-background text-foreground hover:border-brand/40 hover:bg-surface hover:shadow-card",
        onDark: "border border-white/25 bg-white/5 text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/12",
        ghost: "text-brand hover:bg-primary-light",
      },
      size: { md: "min-h-11 px-5 py-2 text-sm", lg: "min-h-13 px-7 py-3 text-base" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    /** Shows a spinner, marks the button busy and blocks repeat clicks. */
    loading?: boolean;
  };

export function Button({ className, variant, size, asChild, loading = false, disabled, children, ...props }: ButtonProps) {
  const Component = asChild ? Slot : "button";
  return (
    <Component
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={asChild ? undefined : disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <LoaderCircle aria-hidden className="animate-spin" />}
      <Slottable>{children}</Slottable>
    </Component>
  );
}
