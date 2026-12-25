import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { areas } from "@/lib/site";

export function AreasSection() {
  if (!areas.confirmed) return null;

  return (
    <section id="areas" className="bg-brand-surface py-20 dark:bg-[#101010] lg:py-28">
      <Container>
        <SectionHeading align="left" title="De Itaipuaçu a Ponta Negra." />
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {areas.districts.map((district) => (
            <div key={district.name} className="border-t-2 border-brand-blue pt-5">
              <h3 className="text-2xl font-bold text-brand-black dark:text-white">{district.name}</h3>
              <p className="mt-3 leading-8 text-brand-muted dark:text-white/75">{district.places.join(", ")}.</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
