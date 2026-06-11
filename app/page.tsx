import { BenefitsSection } from "@/sections/benefits-section";
import { CtaSection } from "@/sections/cta-section";
import { FeaturesSection } from "@/sections/features-section";
import { Footer } from "@/sections/footer";
import { Header } from "@/sections/header";
import { HeroSection } from "@/sections/hero-section";
import { HowItWorksSection } from "@/sections/how-it-works-section";
import { ImpactSection } from "@/sections/impact-section";
import { TestimonialsSection } from "@/sections/testimonials-section";

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Bora Maricá",
    operatingSystem: "iOS, Android",
    applicationCategory: "TravelApplication",
    description:
      "Plataforma de mobilidade urbana inteligente para acompanhar rotas, horários e informações em tempo real em Maricá, RJ.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "BRL",
    },
    areaServed: {
      "@type": "City",
      name: "Maricá",
      address: {
        "@type": "PostalAddress",
        addressRegion: "RJ",
        addressCountry: "BR",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Header />
      <main>
        <HeroSection />
        <BenefitsSection />
        <HowItWorksSection />
        <FeaturesSection />
        <ImpactSection />
        <TestimonialsSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
