import type { Metadata } from "next";
import { AreasSection } from "@/sections/areas-section";
import { ContactSection } from "@/sections/contact-section";
import { DriversSection } from "@/sections/drivers-section";
import { Footer } from "@/sections/footer";
import { PurposeSection } from "@/sections/purpose-section";
import { SupportPointSection } from "@/sections/support-point-section";

const title = "Motorista parceiro e ponto de apoio";
const description =
  "Dirija com o Bora Maricá. Conheça o ponto de apoio em Itaipuaçu e o app do motorista para Android e iPhone.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/motorista" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/motorista",
    siteName: "Bora Maricá",
    title: `${title} | Bora Maricá`,
    description,
    images: [{ url: "/images/og-bora-marica.jpg", width: 1200, height: 630, alt: "Logo do Bora Maricá" }],
  },
};

export default function MotoristaPage() {
  return (
    <div className="dark">
      <main>
        <SupportPointSection />
        <div className="relative">
          <DriversSection />
          <PurposeSection />
          <AreasSection />
          <ContactSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
