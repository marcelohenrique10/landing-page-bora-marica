import Image from "next/image";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { steps } from "@/lib/site";

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="bg-white py-24 dark:bg-brand-black">
      <Container>
        <SectionHeading
          eyebrow="Como funciona"
          title="Comece em poucos passos."
          description="Uma jornada simples para consultar, planejar e acompanhar seu deslocamento com clareza."
        />
        <div className="relative mt-16 grid gap-5 lg:grid-cols-3">
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-brand-line to-transparent dark:via-white/[0.16] lg:block" />
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={index * 0.08}>
                <article className="relative h-full rounded-lg border border-brand-line bg-white p-6 shadow-[0_12px_40px_rgba(10,10,10,0.04)] dark:border-white/10 dark:bg-white/[0.06]">
                  <div className="absolute right-4 top-4 opacity-10">
                    <Image src="/images/logo.png" alt="" width={32} height={32} className="h-8 w-8" />
                  </div>
                  <div className="mb-8 flex items-center gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-black text-white dark:bg-white dark:text-brand-black">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold text-brand-red">
                      Etapa {index + 1}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-brand-black dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-7 text-brand-muted dark:text-white/[0.64]">
                    {step.description}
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
