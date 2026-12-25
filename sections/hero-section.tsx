import Image from "next/image";
import { Container } from "@/components/container";
import { Phone } from "@/components/phone";
import { Serra } from "@/components/serra";
import { StoreButtons } from "@/components/store-buttons";

const chip =
  "absolute hidden rounded-2xl border border-brand-line bg-white/95 px-4 py-3 shadow-glass dark:border-white/10 dark:bg-[#1b1d22] sm:block";

export function HeroSection() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-white pt-40 dark:bg-brand-black lg:pt-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(0,87,255,0.16),transparent_34%),radial-gradient(circle_at_12%_70%,rgba(235,28,36,0.14),transparent_30%)]" />
      <Serra
        className="absolute inset-x-0 bottom-0 h-28 text-brand-red sm:h-40"
        fill="fill-brand-surface dark:fill-[#101010]"
      />
      <Container className="relative z-10 grid items-center gap-12 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24">
        <div className="lg:pb-32">
          <h1 className="text-balance text-[2.9rem] font-black leading-[0.98] tracking-tight text-brand-black dark:text-white sm:text-7xl lg:text-[5.2rem]">
            Seu carro chega com motorista <span className="text-brand-red">daqui.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-brand-muted dark:text-white/70 sm:text-xl">
            Peça pelo celular, veja quem vem buscar você e acompanhe o carro no
            mapa até a sua porta.
          </p>
          <StoreButtons app="passageiro" tone="dark" className="mt-8" />
          <p className="mt-5 font-medium text-brand-muted dark:text-white/70">Grátis para Android e iPhone.</p>
        </div>

        <div className="relative mx-auto w-full max-w-[540px]">
          {/* Rota da logo: do pino ao carro, passando por trás do celular */}
          <svg aria-hidden viewBox="0 0 540 660" className="absolute inset-0 h-full w-full overflow-visible">
            <path
              d="M62 176C-30 330 10 610 262 640c120 14 190-30 214-96"
              fill="none"
              stroke="#EB1C24"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray="20 24"
              className="motion-safe:animate-dash"
            />
            <path
              d="M62 60a44 44 0 0 0-44 44c0 32 44 74 44 74s44-42 44-74a44 44 0 0 0-44-44zm0 62a18 18 0 1 1 0-36 18 18 0 0 1 0 36z"
              fill="#EB1C24"
            />
          </svg>
          <Phone
            src="/images/app/passageiro-chegando.webp"
            alt="Tela do app: Seu motorista está chegando, com modelo e placa do carro"
            priority
            className="relative mx-auto w-[58%] max-w-[300px]"
          />
          <Image
            src="/images/carro.png"
            alt=""
            width={360}
            height={362}
            priority
            className="absolute bottom-[8%] right-[-2%] w-[30%] drop-shadow-[0_16px_18px_rgba(10,10,10,0.28)]"
          />
          <div className={`${chip} right-0 top-[14%]`}>
            <p className="text-xs font-medium text-brand-muted dark:text-white/60">Aviso no celular</p>
            <p className="mt-0.5 font-bold text-brand-black dark:text-white">O carro está na porta</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
