import { Container } from "@/components/container";
import { Logo } from "@/components/logo";
import { contact, sides, siteConfig } from "@/lib/site";

const links = [
  { label: sides.passageiro.label, href: sides.passageiro.path },
  { label: sides.motorista.label, href: sides.motorista.path },
  { label: "WhatsApp", href: contact.whatsapp },
  { label: "Instagram", href: contact.instagram },
  { label: "Ponto de apoio no mapa", href: contact.maps },
  { label: "Privacidade", href: siteConfig.privacyUrl },
];

export function Footer() {
  return (
    <footer className="relative bg-white py-10 dark:bg-brand-black">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <Logo variant="completa" className="h-auto w-56" />
          <nav aria-label="Rodapé" className="grid grid-cols-2 gap-x-10 gap-y-2">
            {links.map((item) => (
              <a
                key={item.label}
                href={item.href}
                {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="py-1 font-medium text-brand-muted transition hover:text-brand-black dark:text-white/75 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <p className="mt-10 border-t border-brand-line pt-6 text-sm text-brand-muted dark:border-white/10 dark:text-white/70">
          © {new Date().getFullYear()} {siteConfig.company}. Maricá, RJ.
        </p>
      </Container>
    </footer>
  );
}
