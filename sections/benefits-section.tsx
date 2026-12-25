import Image from "next/image";
import { BellRing, CarFront, Wallet } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const card =
  "h-full overflow-hidden rounded-3xl border border-brand-line bg-white shadow-[0_12px_40px_rgba(10,10,10,0.05)] dark:border-white/10 dark:bg-white/[0.06]";
const title = "text-2xl font-extrabold tracking-tight text-brand-black dark:text-white";
const text = "mt-2 leading-7 text-brand-muted dark:text-white/70";

export function BenefitsSection() {
  return (
    <section id="beneficios" className="bg-brand-surface py-20 dark:bg-[#101010] lg:py-28">
      <Container>
        <SectionHeading align="left" title="Você sabe quem vem, onde está e quando chega." />
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <article className={`${card} flex flex-col`}>
              <div className="p-7 sm:p-9">
                <h3 className={title}>Quem vem buscar você</h3>
                <p className={`${text} max-w-md`}>
                  Nome, foto, carro e placa aparecem antes do embarque. Se
                  precisar, ligue ou mande mensagem pelo app.
                </p>
              </div>
              <div className="mt-auto bg-brand-blue px-6 pt-8 sm:px-14">
                <Image
                  src="/images/app/recorte-motorista.webp"
                  alt="Cartão do motorista no app, com carro, placa, nota e botões de ligar e conversar"
                  width={1000}
                  height={639}
                  sizes="(max-width: 1024px) 90vw, 560px"
                  className="h-auto w-full rounded-t-2xl"
                />
              </div>
            </article>
          </Reveal>
          <Reveal className="lg:col-span-5">
            <article className={`${card} flex flex-col`}>
              <div className="p-7 sm:p-9">
                <CarFront aria-hidden className="mb-4 h-8 w-8 text-brand-red" />
                <h3 className={title}>Carros por perto, no mapa</h3>
                <p className={text}>Veja quais estão livres ou ocupados e siga o seu até a porta.</p>
              </div>
              <Image
                src="/images/app/recorte-mapa.webp"
                alt="Mapa do app com o carro a caminho do passageiro"
                width={1000}
                height={958}
                sizes="(max-width: 1024px) 90vw, 480px"
                className="mt-auto h-64 w-full object-cover object-left-top lg:h-72"
              />
            </article>
          </Reveal>
          <Reveal className="lg:col-span-5">
            <article className={`${card} p-7 sm:p-9`}>
              <BellRing aria-hidden className="mb-4 h-8 w-8 text-brand-red" />
              <h3 className={title}>Aviso na chegada</h3>
              <p className={text}>Espere dentro de casa. O app avisa quando o carro estiver na porta.</p>
            </article>
          </Reveal>
          <Reveal className="lg:col-span-7">
            <article className="h-full rounded-3xl bg-brand-red p-7 text-white sm:p-9">
              <Wallet aria-hidden className="mb-4 h-8 w-8" />
              <h3 className="text-2xl font-extrabold tracking-tight">A cobrança só começa no embarque</h3>
              <p className="mt-2 max-w-md text-lg leading-7">
                Funciona como no táxi: a contagem inicia quando você entra no carro.
              </p>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
