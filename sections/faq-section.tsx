import { Plus } from "lucide-react";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { faq } from "@/lib/site";

export function FaqSection() {
  return (
    <section id="duvidas" className="bg-white py-20 dark:bg-brand-black lg:py-28">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading align="left" title="Ficou alguma dúvida?" />
        <div className="border-t border-brand-line dark:border-white/15">
          {faq.map((item, index) => (
            <details key={item.q} open={index === 0} className="group border-b border-brand-line dark:border-white/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-xl font-bold text-brand-black dark:text-white [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus aria-hidden className="h-5 w-5 shrink-0 text-brand-red transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-xl pb-6 text-lg leading-8 text-brand-muted dark:text-white/70">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
