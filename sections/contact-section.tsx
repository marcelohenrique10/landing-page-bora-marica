import { Container } from "@/components/container";
import { StoreButtons } from "@/components/store-buttons";
import { contact } from "@/lib/site";

const link = "underline decoration-brand-red decoration-2 underline-offset-4 transition hover:decoration-white";

export function ContactSection() {
  return (
    <section id="contato" className="bg-brand-black pb-20 text-white lg:pb-28">
      <Container>
        <div id="download" className="grid gap-10 rounded-3xl bg-brand-red px-6 py-12 sm:px-10 lg:grid-cols-2 lg:items-center lg:px-16 lg:py-16">
          <h2 className="text-balance text-4xl font-black leading-none tracking-tight sm:text-6xl">
            Bora dirigir com a gente?
          </h2>
          <div>
            <a
              href={contact.whatsappDriver}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 items-center justify-center rounded-xl bg-brand-black px-6 text-lg font-bold transition hover:bg-black/80"
            >
              Chamar no WhatsApp
            </a>
            <p className="mb-3 mt-7 font-semibold">Baixe o app do motorista</p>
            <StoreButtons app="motorista" />
          </div>
        </div>

        <dl className="mt-16 grid gap-10 text-lg leading-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="font-bold">Endereço</dt>
            <dd className="mt-2 text-white/80">
              {contact.street}
              <br />
              {contact.district}
              <br />
              <a href={contact.maps} target="_blank" rel="noopener noreferrer" className={`${link} text-white`}>
                Abrir no Google Maps
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-bold">Horário</dt>
            <dd className="mt-2 text-white/80">
              {contact.hours[0]}
              <br />
              {contact.hours[1]}
            </dd>
          </div>
          <div>
            <dt className="font-bold">WhatsApp</dt>
            <dd className="mt-2">
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className={link}>
                {contact.whatsappLabel}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-bold">Instagram</dt>
            <dd className="mt-2">
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className={link}>
                {contact.instagramLabel}
              </a>
            </dd>
          </div>
        </dl>
      </Container>
    </section>
  );
}
