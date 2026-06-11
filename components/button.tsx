import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "dark" | "light";
  className?: string;
  icon?: boolean;
};

const variants = {
  primary:
    "bg-brand-blue text-white shadow-[0_18px_40px_rgba(0,87,255,0.24)] hover:bg-[#0048D6]",
  secondary:
    "border border-brand-line bg-white text-brand-black hover:border-brand-black/20 hover:bg-brand-surface dark:border-white/[0.12] dark:bg-white/[0.08] dark:text-white dark:hover:bg-white/[0.12]",
  dark: "bg-brand-black text-white hover:bg-black/85 dark:bg-white dark:text-brand-black dark:hover:bg-white/90",
  light: "bg-white text-brand-black hover:bg-white/90",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  icon = true,
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2 dark:focus:ring-offset-brand-black",
        variants[variant],
        className,
      )}
    >
      {children}
      {icon ? <ArrowRight aria-hidden className="h-4 w-4" /> : null}
    </Link>
  );
}
