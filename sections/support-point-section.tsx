import Image from "next/image";
import { Container } from "@/components/container";
import { LoopVideo } from "@/components/loop-video";
import { contact, tour } from "@/lib/site";

const panel = "sticky top-0 h-svh min-h-[600px] overflow-hidden bg-brand-black text-white";
const media = "absolute inset-0 lg:inset-y-0 lg:left-auto lg:right-[8%] lg:aspect-[9/16]";
const shade =
  "pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,0.96)_8%,rgba(10,10,10,0.86)_38%,transparent_68%,rgba(10,10,10,0.6))] lg:hidden";
const copy = "relative z-10 flex h-full flex-col justify-end pb-12 lg:justify-center lg:pb-0 lg:pt-20";
const title = "text-balance font-black leading-[0.95] tracking-tight";

// Cada painel gruda no topo e o próximo sobe por cima: rolar é entrar no lugar.
export function SupportPointSection() {
  return (
    <div id="ponto-de-apoio">
      <section className={panel}>
        <LoopVideo
          src="/video/ponto-de-apoio.mp4"
          poster="/images/ponto/fachada.webp"
          label="Da calçada até a mesa de atendimento do ponto de apoio do Bora Maricá"
          className={media}
        />
        <div className={shade} />
        <Container className={`${copy} pointer-events-none`}>
          <div className="pointer-events-auto lg:max-w-[52%]">
            <h1 className={`${title} text-[clamp(2.4rem,13vw,3.1rem)] sm:text-7xl xl:text-[6.4rem]`}>
              Motorista daqui tem onde <span className="text-brand-red">parar.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg leading-7 text-white/85 lg:text-xl lg:leading-8">
              Conheça o ponto de apoio do Bora Maricá, em Itaipuaçu.
            </p>
            <div className="mt-7 grid gap-3 sm:flex">
              <a
                href={contact.whatsappDriver}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center rounded-xl bg-brand-red px-6 font-bold transition hover:bg-[#c9141b]"
              >
                Seja motorista parceiro
              </a>
              <a
                href="#download"
                className="inline-flex h-14 items-center justify-center rounded-xl bg-white px-6 font-bold text-brand-black transition hover:bg-white/90"
              >
                Baixar o app
              </a>
            </div>
          </div>
        </Container>
      </section>

      {tour.map((stop) => (
        <section key={stop.image} className={panel}>
          <div className={media}>
            <Image src={stop.image} alt={stop.alt} fill sizes="(max-width: 1024px) 100vw, 56vh" className="object-cover" />
          </div>
          <div className={shade} />
          <Container className={copy}>
            <div className="lg:max-w-[52%]">
              <h2 className={`${title} text-6xl sm:text-7xl xl:text-[7.5rem]`}>{stop.title}</h2>
              <p className="mt-5 max-w-md text-lg leading-7 text-white/85 lg:text-xl lg:leading-8">{stop.text}</p>
            </div>
          </Container>
        </section>
      ))}
    </div>
  );
}
