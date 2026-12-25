"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { Logo } from "@/components/logo";
import { SideSwitch } from "@/components/side-switch";
import { ThemeToggle } from "@/components/theme-toggle";
import { areas, sides } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const side = pathname.startsWith(sides.motorista.path) ? "motorista" : "passageiro";
  const { path } = sides[side];
  const links = sides[side].links.filter((link) => areas.confirmed || link.href !== "#areas");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // O lado do motorista é sempre escuro, como o ponto de apoio.
  return (
    <div className={side === "motorista" ? "dark" : undefined}>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled || open
            ? "glass-header"
            : side === "motorista"
              ? "bg-gradient-to-b from-brand-black via-brand-black/75 to-transparent"
              : "bg-transparent",
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-6 lg:h-20">
          <Link href={path} aria-label="Bora Maricá" className="flex shrink-0 items-center">
            <Logo variant="horizontal" className="h-6 w-auto min-[360px]:h-7" />
          </Link>

          <SideSwitch side={side} className="hidden lg:grid" />

          <div className="hidden items-center gap-6 lg:flex">
            <nav aria-label="Nesta página" className="flex items-center gap-6">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hidden whitespace-nowrap text-sm font-medium text-brand-muted transition hover:text-brand-black dark:text-white/75 dark:hover:text-white xl:block"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            {side === "passageiro" ? <ThemeToggle /> : null}
            <Button href="#download" className="h-10 whitespace-nowrap px-4" icon={false}>
              Baixar o app
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            {side === "passageiro" ? <ThemeToggle /> : null}
            <button
              type="button"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-line bg-white text-brand-black dark:border-white/[0.12] dark:bg-white/[0.08] dark:text-white"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </Container>

        <Container className="pb-3 lg:hidden">
          <SideSwitch side={side} />
        </Container>

        {open ? (
          <div className="border-t border-brand-line bg-white dark:border-white/10 dark:bg-brand-black lg:hidden">
            <Container className="grid gap-1 py-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 font-medium text-brand-black transition hover:bg-brand-surface dark:text-white dark:hover:bg-white/[0.08]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#download"
                onClick={() => setOpen(false)}
                className="mt-2 flex h-12 items-center justify-center rounded-lg bg-brand-blue font-bold text-white"
              >
                Baixar o app
              </a>
            </Container>
          </div>
        ) : null}
      </header>
    </div>
  );
}
