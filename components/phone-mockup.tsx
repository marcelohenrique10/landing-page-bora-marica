import Image from "next/image";
import { LocateFixed, MapPin, Navigation2, Route } from "lucide-react";
import { appHighlights } from "@/lib/site";

export function PhoneMockup() {
  return (
    <div className="relative mx-auto aspect-[0.49] w-full max-w-[330px] rounded-[2.1rem] border border-black/10 bg-brand-black p-3 shadow-premium dark:border-white/10">
      <div className="absolute left-1/2 top-3 z-20 h-6 w-28 -translate-x-1/2 rounded-full bg-black" />
      <div className="relative h-full overflow-hidden rounded-[1.65rem] bg-[#F7F9FC]">
        <div className="absolute inset-0 bg-subtle-grid bg-[size:28px_28px]" />
        
        {/* Splash/App Identity Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.04]">
          <Image src="/images/logo.png" alt="" width={160} height={160} className="h-40 w-40 object-contain" />
        </div>

        <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between bg-white/[0.82] px-5 pb-4 pt-8 backdrop-blur-xl">
          <div>
            <p className="text-xs font-medium text-brand-muted">Bora Maricá</p>
            <p className="text-lg font-semibold text-brand-black">Mapa ao vivo</p>
          </div>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-blue/10 p-1.5 relative">
            <Image src="/images/logo.png" alt="" fill className="object-contain p-1.5" />
          </span>
        </div>

        <div className="absolute left-8 top-36 h-[420px] w-[420px] -rotate-12 rounded-full border-[22px] border-brand-blue/[0.12]" />
        <div className="absolute -left-20 top-44 h-[280px] w-[390px] rotate-12 rounded-full border-[18px] border-brand-red/10" />
        <div className="absolute left-12 top-48 h-3 w-3 rounded-full bg-brand-red shadow-[0_0_0_8px_rgba(255,45,45,0.14)]" />
        <div className="absolute right-14 top-60 h-3 w-3 rounded-full bg-brand-blue shadow-[0_0_0_8px_rgba(0,87,255,0.14)]" />
        <div className="absolute bottom-40 left-16 h-3 w-3 rounded-full bg-brand-blue shadow-[0_0_0_8px_rgba(0,87,255,0.14)]" />

        <div className="absolute left-14 top-52 h-40 w-1 rotate-[42deg] rounded-full bg-brand-blue/70" />
        <div className="absolute left-[8.8rem] top-[17.2rem] h-28 w-1 -rotate-[18deg] rounded-full bg-brand-red/70" />
        <div className="absolute right-20 top-72 flex h-12 w-12 animate-pulse-route items-center justify-center rounded-full bg-brand-blue text-white shadow-[0_18px_36px_rgba(0,87,255,0.32)]">
          <LocateFixed className="h-5 w-5" />
        </div>

        <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-black/[0.08] bg-white/[0.92] p-4 shadow-glass backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-brand-muted">Rota ativa</p>
              <p className="text-base font-semibold text-brand-black">
                Centro de Maricá
              </p>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
              <Navigation2 className="h-4 w-4" />
            </span>
          </div>
          <div className="space-y-2.5">
            {appHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-xl bg-brand-surface px-3 py-2.5"
                >
                  <span className="flex items-center gap-2 text-xs font-medium text-brand-muted">
                    <Icon className="h-3.5 w-3.5 text-brand-red" />
                    {item.label}
                  </span>
                  <span className="max-w-[9rem] truncate text-right text-xs font-semibold text-brand-black">
                    {item.value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="absolute left-5 top-[8.4rem] rounded-xl bg-white/90 px-3 py-2 text-xs font-semibold text-brand-black shadow-glass">
          <MapPin className="mr-1 inline h-3.5 w-3.5 text-brand-red" />
          Ponto 12
        </div>
        <div className="absolute right-5 top-[13.2rem] rounded-xl bg-brand-black px-3 py-2 text-xs font-semibold text-white shadow-glass">
          <Route className="mr-1 inline h-3.5 w-3.5 text-brand-red" />
          4 min
        </div>
      </div>
    </div>
  );
}
