import Image from "next/image";
import { Container } from "@/components/container";
import { purpose } from "@/lib/site";

export function PurposeSection() {
  return (
    <section id="missao" className="relative overflow-hidden bg-brand-black py-24 text-white lg:py-36">
      <Image src="/images/ponto/parede.webp" alt="" fill sizes="100vw" className="object-cover opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-brand-black/70 to-brand-black" />
      <Container className="relative">
        <blockquote className="max-w-5xl text-balance font-[family-name:var(--font-display)] text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          “{purpose.quote}”
        </blockquote>
        <dl className="mt-16 grid gap-10 lg:grid-cols-3">
          {purpose.items.map((item) => (
            <div key={item.title} className="border-t-2 border-brand-red pt-5">
              <dt className="text-2xl font-bold">{item.title}</dt>
              <dd className="mt-3 text-lg leading-8 text-white/80">{item.text}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
