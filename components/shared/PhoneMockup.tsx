import Image from "next/image";
import { cn } from "@/lib/utils";

export function PhoneMockup({ src, alt, className, priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={cn("w-full max-w-[17rem] rounded-[2.25rem] border border-white/10 bg-[#0b0f0e] p-2.5 shadow-raised", className)}>
      <div className="overflow-hidden rounded-hero bg-[#121816] pt-2">
        <Image src={src} alt={alt} width={709} height={1456} preload={priority} fetchPriority={priority ? "high" : undefined} sizes="(max-width: 640px) 70vw, 272px" className="h-auto w-full" />
      </div>
    </div>
  );
}
