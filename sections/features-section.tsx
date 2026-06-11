import Image from "next/image";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { features } from "@/lib/site";

export function FeaturesSection() {
  return (
    <section
      id="recursos"
      className="overflow-hidden bg-brand-surface py-24 dark:bg-[#101010]"
    >
      <Container>
        <SectionHeading
          eyebrow="Recursos"
          title="Tecnologia para tornar cada deslocamento mais previsível."
          description="O Bora Maricá combina dados, design e simplicidade para entregar uma experiência de mobilidade urbana mais moderna."
        />
        <div className="relative mt-16 grid gap-6">
          <div className="absolute left-1/2 top-0 -z-10 h-full w-px bg-gradient-to-b from-transparent via-brand-blue/20 to-transparent lg:block hidden" />
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.title} delay={index * 0.08}>
                <article className="relative grid items-center gap-8 rounded-lg border border-brand-line bg-white p-6 shadow-[0_12px_42px_rgba(10,10,10,0.04)] dark:border-white/10 dark:bg-white/[0.06] md:grid-cols-[0.8fr_1.2fr] md:p-8">
                  <div className="absolute -right-4 -top-4 opacity-[0.03]">
                    <Image src="/images/logo.png" alt="" width={128} height={128} className="h-32 w-32 rotate-12" />
                  </div>
                  <div className="flex min-h-48 items-center justify-center rounded-lg bg-brand-black p-8 text-white dark:bg-white dark:text-brand-black">
                    <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-current/18">
                      <div className="absolute inset-5 rounded-full border border-current/18" />
                      <Icon className="h-10 w-10" />
                    </div>
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-brand-blue">
                      Bloco {index + 1}
                    </span>
                    <h3 className="mt-3 text-2xl font-semibold text-brand-black sm:text-3xl dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-4 max-w-2xl text-base leading-8 text-brand-muted dark:text-white/[0.64]">
                      {feature.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
