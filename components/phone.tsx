import Image from "next/image";
import { cn } from "@/lib/utils";

export function Phone({ src, alt, className, priority }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={cn("rounded-[2.6rem] border border-black/10 bg-brand-black p-2.5 shadow-premium dark:border-white/20", className)}>
      <Image
        src={src}
        alt={alt}
        width={720}
        height={1558}
        priority={priority}
        sizes="310px"
        className="h-auto w-full rounded-[2.05rem]"
      />
    </div>
  );
}
