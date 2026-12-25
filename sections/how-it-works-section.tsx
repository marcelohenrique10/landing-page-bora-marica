import { Container } from "@/components/container";
import { Phone } from "@/components/phone";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { steps } from "@/lib/site";

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="bg-white py-20 dark:bg-brand-black lg:py-28">
      <Container>
        <SectionHeading title="Do pedido ao fim da viagem." />
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 0.08} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-brand-line bg-brand-surface dark:border-white/10 dark:bg-white/[0.06]">
                  <div className="p-7">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-red text-lg font-extrabold text-white">
                      {index + 1}
                    </span>
                    <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-brand-black dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 leading-7 text-brand-muted dark:text-white/70">{step.description}</p>
                  </div>
                  <div className={`relative mt-auto overflow-hidden px-6 ${index === 2 ? "h-[330px]" : "flex h-[330px] items-end"}`}>
                    <Phone src={step.image} alt={step.alt} className="mx-auto w-[230px]" />
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-center text-sm text-brand-muted dark:text-white/60">
          Telas ilustrativas. Nomes, placas e endereços são exemplos.
        </p>
      </Container>
    </section>
  );
}
