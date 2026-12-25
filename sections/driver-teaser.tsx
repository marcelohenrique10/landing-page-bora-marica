import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { sides } from "@/lib/site";

export function DriverTeaser() {
  return (
    <section className="overflow-hidden bg-brand-black text-white">
      <Container className="grid items-center gap-10 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-0">
        <div className="md:py-24">
          <h2 className="text-balance text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
            Você dirige? Temos um lugar para você.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-8 text-white/80">
            Entre no nosso ponto de apoio e veja como funciona o app do motorista.
          </p>
          <Link
            href={sides.motorista.path}
            className="mt-8 inline-flex h-14 items-center rounded-xl bg-brand-red px-6 font-bold transition hover:bg-[#c9141b]"
          >
            Ver o lado do motorista
          </Link>
        </div>
        <Image
          src="/images/ponto/entrada.webp"
          alt="Interior do ponto de apoio do Bora Maricá"
          width={720}
          height={1280}
          sizes="(max-width: 768px) 100vw, 45vw"
          className="aspect-[4/5] w-full rounded-2xl object-cover object-[50%_30%] md:aspect-auto md:h-[560px] md:rounded-none"
        />
      </Container>
    </section>
  );
}
