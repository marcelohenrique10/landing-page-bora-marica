import Image from "next/image";
import { Container } from "@/components/container";
import { StoreButtons } from "@/components/store-buttons";
import { driverFacts, driverScreens } from "@/lib/site";
import { cn } from "@/lib/utils";

export function DriversSection() {
  return (
    <section id="app" className="relative overflow-hidden bg-brand-black py-20 text-white lg:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_12%,rgba(0,87,255,0.38),transparent_32%),radial-gradient(circle_at_86%_60%,rgba(235,28,36,0.34),transparent_34%)]" />
      <Container className="relative grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="min-w-0">
          <h2 className="text-balance text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
            Você dirige. O app mostra a corrida inteira.
          </h2>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 sm:grid-cols-2">
            {driverFacts.map((fact) => (
              <div key={fact.title} className="bg-[#101116] p-6">
                <dt className="text-lg font-bold">{fact.title}</dt>
                <dd className="mt-1.5 leading-6 text-white/75">{fact.description}</dd>
              </div>
            ))}
          </dl>
          <StoreButtons app="motorista" className="mt-8" />
        </div>
        <div className="min-w-0">
          <ul className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
            {driverScreens.map((screen, index) => (
              <li key={screen.image} className={cn("w-[64vw] shrink-0 snap-center sm:w-auto", index === 1 && "lg:translate-y-10")}>
                <Image
                  src={screen.image}
                  alt={screen.alt}
                  width={720}
                  height={1564}
                  sizes="(max-width: 640px) 64vw, 220px"
                  className="h-auto w-full rounded-2xl ring-1 ring-white/20"
                />
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-white/70 lg:mt-16">Telas ilustrativas. Nomes, endereços e valores são exemplos.</p>
        </div>
      </Container>
    </section>
  );
}
