"use client";

import Image from "next/image";
import { ArrowDown, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { PhoneMockup } from "@/components/phone-mockup";
import { Reveal } from "@/components/reveal";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-white pt-28 dark:bg-brand-black sm:pt-32"
    >
      <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.05]">
        <div 
          className="absolute -right-20 -top-20 h-[600px] w-[600px] grayscale"
          style={{ 
            backgroundImage: "url('/images/logo.png')",
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat"
          }}
        />
        <div 
          className="absolute -left-20 bottom-0 h-[400px] w-[400px] grayscale"
          style={{ 
            backgroundImage: "url('/images/logo.png')",
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            transform: "rotate(15deg)"
          }}
        />
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(0,87,255,0.12),transparent_32%),radial-gradient(circle_at_18%_64%,rgba(255,45,45,0.14),transparent_28%),radial-gradient(circle_at_50%_50%,rgba(255,45,45,0.03),transparent_50%)]" />
      <Container className="relative z-10 grid min-h-[calc(100svh-5rem)] items-center gap-14 pb-16 lg:grid-cols-[1fr_0.86fr] lg:gap-12">
        <Reveal className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/5 px-4 py-2 text-sm font-semibold text-brand-red shadow-sm dark:border-brand-red/30 dark:bg-brand-red/10">
            <div className="h-2 w-2 animate-pulse rounded-full bg-brand-red" />
            Mobilidade Inteligente em Maricá
          </div>
          <h1 className="text-balance text-5xl font-semibold leading-[1.02] text-brand-black sm:text-6xl lg:text-7xl dark:text-white">
            Movimente-se pela cidade com <span className="text-brand-red">mais inteligência.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-muted sm:text-xl dark:text-white/[0.66]">
            Acompanhe rotas, horários e informações em tempo real através de
            uma experiência moderna e intuitiva.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#download">Baixar Aplicativo</Button>
            <Button href="#recursos" variant="secondary">
              Conhecer Recursos
            </Button>
          </div>
          <div className="mt-9 grid max-w-xl gap-3 text-sm font-medium text-brand-muted sm:grid-cols-3 dark:text-white/60">
            {["Rotas ao vivo", "Interface simples", "Dados confiáveis"].map(
              (item) => (
                <span key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-blue" />
                  {item}
                </span>
              ),
            )}
          </div>
        </Reveal>

        <Reveal delay={0.15} className="relative">
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-16 -top-16 z-20 hidden h-[240px] w-[240px] lg:block"
          >
            <Image
              src="/images/logo.png"
              alt="Bora Maricá Logo"
              width={240}
              height={240}
              priority
              className="h-full w-full object-contain drop-shadow-sm"
            />
          </motion.div>

          <div className="absolute -left-4 top-20 hidden rounded-2xl border border-brand-line bg-white/[0.88] p-4 shadow-glass backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.08] sm:block">
            <p className="text-xs font-medium text-brand-muted dark:text-white/60">
              Chegada estimada
            </p>
            <p className="mt-1 text-2xl font-semibold text-brand-black dark:text-white">
              4 min
            </p>
          </div>
          <div className="absolute -right-2 bottom-24 hidden rounded-2xl border border-brand-line bg-white/[0.88] p-4 shadow-glass backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.08] sm:block">
            <p className="text-xs font-medium text-brand-muted dark:text-white/60">
              Atualização
            </p>
            <p className="mt-1 text-lg font-semibold text-brand-black dark:text-white">
              Tempo real
            </p>
          </div>
          <PhoneMockup />
        </Reveal>
      </Container>
      <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-muted lg:flex">
        Role
        <ArrowDown className="h-4 w-4" />
      </div>
    </section>
  );
}
