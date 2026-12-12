import Image from "next/image";
import { cn } from "@/lib/utils";

export function PhoneMockup({ src, alt, className, priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div
      className={cn(
        "relative w-full max-w-[17rem] rounded-[2.5rem] bg-linear-to-b from-[#2a3330] to-[#0b0f0e] p-[3px] shadow-raised",
        className,
      )}
    >
      <div className="rounded-[2.35rem] bg-[#0b0f0e] p-2.5 ring-1 ring-white/10">
        {/* Speaker notch */}
        <span aria-hidden className="absolute top-4 left-1/2 z-10 h-1.5 w-14 -translate-x-1/2 rounded-full bg-black/80" />
        <div className="overflow-hidden rounded-[1.9rem] bg-[#121816] pt-2">
          <Image
            src={src}
            alt={alt}
            width={709}
            height={1456}
            preload={priority}
            fetchPriority={priority ? "high" : undefined}
            sizes="(max-width: 640px) 70vw, 272px"
            draggable={false}
            className="h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}
