import Image from "next/image";
import { Apple, Play } from "lucide-react";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { siteConfig } from "@/lib/site";

export function CtaSection() {
  return (
    <section id="download" className="bg-white px-4 py-8 dark:bg-brand-black">
      <Container className="rounded-lg bg-gradient-to-br from-brand-blue via-brand-blue to-brand-red px-6 py-16 text-white sm:px-10 lg:px-16 lg:py-20">
        <Reveal>
          <div className="mb-10 flex justify-center lg:justify-start">
            <Image
              src="/images/logo-nome.png"
              alt="Bora Maricá"
              width={180}
              height={48}
              className="h-12 w-auto brightness-0 invert"
            />
          </div>
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h2 className="text-balance text-4xl font-semibold sm:text-5xl">
                Pronto para transformar sua mobilidade?
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/[0.78]">
                Baixe agora o Bora Maricá e tenha uma experiência mais
                inteligente ao se locomover pela cidade.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button href={siteConfig.playStoreUrl} variant="light" className="min-w-40" icon={false}>
                <Play className="h-4 w-4" />
                Google Play
              </Button>
              <Button href={siteConfig.appStoreUrl} variant="dark" className="min-w-40" icon={false}>
                <Apple className="h-4 w-4" />
                App Store
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
