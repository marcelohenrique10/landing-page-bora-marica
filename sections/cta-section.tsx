import Image from "next/image";
import { Container } from "@/components/container";
import { StoreButtons } from "@/components/store-buttons";

export function CtaSection() {
  return (
    <section id="download" className="bg-white px-4 pb-10 dark:bg-brand-black">
      <Container className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-blue from-40% to-brand-red px-6 py-14 text-white sm:px-10 lg:px-16 lg:py-20">
        <Image
          src="/images/carro.png"
          alt=""
          width={360}
          height={362}
          className="absolute -right-10 -top-10 hidden w-72 drop-shadow-[0_20px_24px_rgba(10,10,10,0.3)] md:block"
        />
        <h2 className="relative text-5xl font-black tracking-tight sm:text-7xl">Bora?</h2>
        <p className="relative mt-4 max-w-md text-xl">Baixe o app e peça seu primeiro carro.</p>
        <StoreButtons app="passageiro" className="relative mt-8" />
      </Container>
    </section>
  );
}
