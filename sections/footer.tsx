import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { Container } from "@/components/container";
import { siteConfig } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-line bg-white py-10 dark:border-white/10 dark:bg-brand-black">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1fr_auto_auto] lg:items-start">
          <div>
            <Link
              href="#inicio"
              className="inline-block"
            >
              <Image
                src="/images/logo-nome.png"
                alt="Bora Maricá"
                width={150}
                height={40}
                className="h-10 w-auto dark:brightness-0 dark:invert"
              />
            </Link>
            <p className="mt-4 max-w-md leading-7 text-brand-muted dark:text-white/[0.58]">
              Plataforma de mobilidade urbana inteligente para Maricá, RJ.
            </p>
          </div>
          <nav className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {siteConfig.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-brand-muted transition hover:text-brand-black dark:text-white/[0.58] dark:hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex gap-2">
            {[
              { label: "Instagram", icon: Instagram },
              { label: "Facebook", icon: Facebook },
              { label: "LinkedIn", icon: Linkedin },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href="#"
                  aria-label={item.label}
                  title={item.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-line text-brand-muted transition hover:border-brand-black/20 hover:text-brand-black dark:border-white/10 dark:text-white/[0.58] dark:hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              );
            })}
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-brand-line pt-6 text-sm text-brand-muted dark:border-white/10 dark:text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Bora Maricá. Todos os direitos reservados.</p>
          <div className="flex gap-5">
            <Link href="#" className="transition hover:text-brand-black dark:hover:text-white">
              Termos de uso
            </Link>
            <Link href="#" className="transition hover:text-brand-black dark:hover:text-white">
              Política de privacidade
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
