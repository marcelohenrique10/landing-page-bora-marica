import { cn } from "@/lib/utils";

// A linha da serra que aparece na logo.
const ridge =
  "M0 178C60 150 96 118 150 92c40-19 62-16 100-44 40-30 88-44 134-38 42 6 58 36 92 58 30 20 34 50 74 62 52 14 88 6 140 26 46-16 92-50 160-56 80-6 132 34 206 44 78 10 150-6 220 10 66 14 116 26 164 40";

export function Serra({ className, fill }: { className?: string; fill?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 200" preserveAspectRatio="none" className={cn("block w-full", className)}>
      {fill ? <path d={`${ridge}V200H0z`} className={fill} /> : null}
      <path d={ridge} fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
