"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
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

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "glass-header" : "bg-transparent",
      )}
    >
      <Container className="flex h-20 items-center justify-between">
        <Link
          href="#inicio"
          aria-label="Bora Maricá"
          className="flex items-center"
        >
          <Image
            src="/images/logo-nome.png"
            alt="Bora Maricá"
            width={180}
            height={48}
            priority
            className="h-[42px] w-auto sm:h-[48px] dark:brightness-0 dark:invert"
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {siteConfig.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-muted transition hover:text-brand-black dark:text-white/[0.64] dark:hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button href="#download" className="h-10 px-4" icon={false}>
            Baixar App
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-line bg-white text-brand-black dark:border-white/[0.12] dark:bg-white/[0.08] dark:text-white"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {open ? (
        <div className="border-t border-brand-line bg-white/[0.96] backdrop-blur-xl dark:border-white/10 dark:bg-brand-black/[0.94] lg:hidden">
          <Container className="grid gap-2 py-4">
            {siteConfig.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-brand-black transition hover:bg-brand-surface dark:text-white dark:hover:bg-white/[0.08]"
              >
                {link.label}
              </Link>
            ))}
            <Button href="#download" className="mt-2 w-full" icon={false}>
              Baixar App
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
