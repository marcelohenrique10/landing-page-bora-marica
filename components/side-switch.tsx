import Link from "next/link";
import { sides, type AppKind } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SideSwitch({ side, className }: { side: AppKind; className?: string }) {
  return (
    <nav
      aria-label="Escolha seu lado"
      className={cn("relative grid grid-cols-2 rounded-xl bg-[#ECEEF2] p-1 dark:bg-[#2a2b30]", className)}
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-lg transition duration-300 ease-out",
          side === "motorista" ? "translate-x-full bg-brand-red" : "bg-brand-blue",
        )}
      />
      {(Object.keys(sides) as AppKind[]).map((key) => (
        <Link
          key={key}
          href={sides[key].path}
          aria-current={key === side ? "page" : undefined}
          className={cn(
            "relative flex h-10 items-center justify-center rounded-lg px-5 text-sm font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue",
            key === side ? "text-white" : "text-brand-black/75 hover:text-brand-black dark:text-white/85 dark:hover:text-white",
          )}
        >
          {sides[key].label}
        </Link>
      ))}
    </nav>
  );
}
