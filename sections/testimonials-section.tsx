import { Quote } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { testimonials } from "@/lib/site";

export function TestimonialsSection() {
  return (
    <section className="bg-white py-24 dark:bg-brand-black">
      <Container>
        <SectionHeading
          eyebrow="Depoimentos"
          title="Feito para a rotina real de quem se move por Maricá."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.author} delay={index * 0.07}>
              <article className="h-full rounded-lg border border-brand-line bg-white p-6 shadow-[0_12px_40px_rgba(10,10,10,0.04)] dark:border-white/10 dark:bg-white/[0.06]">
                <Quote className="h-7 w-7 text-brand-blue" />
                <p className="mt-7 text-lg leading-8 text-brand-black dark:text-white">
                  “{testimonial.quote}”
                </p>
                <div className="mt-8 border-t border-brand-line pt-5 dark:border-white/10">
                  <p className="font-semibold text-brand-black dark:text-white">
                    {testimonial.author}
                  </p>
                  <p className="mt-1 text-sm text-brand-muted dark:text-white/[0.56]">
                    {testimonial.role}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
