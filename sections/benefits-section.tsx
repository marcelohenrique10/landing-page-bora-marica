import Image from "next/image";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { benefits } from "@/lib/site";

export function BenefitsSection() {
  return (
    <section id="beneficios" className="bg-brand-surface py-24 dark:bg-[#101010]">
      <Container>
        <div className="mb-8 flex justify-center">
          <Image src="/images/logo.png" alt="" width={40} height={40} className="h-10 w-10 opacity-80" />
        </div>
        <SectionHeading title="Tudo o que você precisa para se locomover melhor." />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Reveal key={benefit.title} delay={index * 0.06}>
                <article className="h-full rounded-lg border border-brand-line bg-white p-6 shadow-[0_12px_40px_rgba(10,10,10,0.04)] transition hover:-translate-y-1 hover:shadow-glass dark:border-white/10 dark:bg-white/[0.06]">
                  <span className="mb-8 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-xl font-semibold text-brand-black dark:text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 leading-7 text-brand-muted dark:text-white/[0.64]">
                    {benefit.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
