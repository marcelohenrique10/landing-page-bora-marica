import { BenefitsSection } from "@/sections/benefits-section";
import { CtaSection } from "@/sections/cta-section";
import { AreasSection } from "@/sections/areas-section";
import { DriverTeaser } from "@/sections/driver-teaser";
import { FaqSection } from "@/sections/faq-section";
import { Footer } from "@/sections/footer";
import { HeroSection } from "@/sections/hero-section";
import { HowItWorksSection } from "@/sections/how-it-works-section";
import { siteConfig } from "@/lib/site";

const schema = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: siteConfig.name,
  operatingSystem: "Android, iOS",
  applicationCategory: "TravelApplication",
  description: siteConfig.description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main>
        <HeroSection />
        <BenefitsSection />
        <HowItWorksSection />
        <AreasSection />
        <DriverTeaser />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
