import Image from "next/image";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { impactStats } from "@/lib/site";

export function ImpactSection() {
  return (
    <section className="relative overflow-hidden bg-brand-black py-24 text-white">
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.03]">
        <Image src="/images/logo.png" alt="" width={500} height={500} className="h-[500px] w-[500px] object-contain grayscale invert" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,87,255,0.34),transparent_28%),radial-gradient(circle_at_80%_62%,rgba(255,45,45,0.28),transparent_24%),radial-gradient(circle_at_50%_80%,rgba(255,45,45,0.1),transparent_40%)]" />
      <Container className="relative z-10">
        <Reveal>
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white/[0.56]">
              Impacto
            </p>
            <h2 className="text-balance text-4xl font-semibold sm:text-5xl lg:text-6xl">
              Conectando Maricá através da tecnologia.
            </h2>
          </div>
        </Reveal>
        <div className="mt-16 grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {impactStats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.05}>
              <div className="h-full bg-brand-black/[0.82] p-6">
                <p className="text-4xl font-semibold sm:text-5xl">{stat.value}</p>
                <p className="mt-3 text-sm font-medium text-white/[0.58]">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
