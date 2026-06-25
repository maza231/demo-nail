import Section, { SectionHeader } from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { services } from "@/data/services";
import { whatsappUrl } from "@/data/siteConfig";

export default function Services() {
  return (
    <Section id="servizi">
      <SectionHeader
        eyebrow="I nostri servizi"
        title="Trattamenti per ogni esigenza"
        subtitle="Dalla manicure più semplice alla nail art più creativa, ogni servizio è pensato per farti sentire al meglio."
        center
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <Card key={s.title}>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-nude text-2xl">
              <span aria-hidden>{s.icon}</span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-xl text-ink">{s.title}</h3>
              <span className="whitespace-nowrap text-sm font-semibold text-mauve">
                {s.price}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              {s.description}
            </p>
          </Card>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Button href={whatsappUrl("Ciao! Vorrei informazioni sui trattamenti 💅")} variant="primary" size="lg" external>
          Richiedi un appuntamento
        </Button>
      </div>
    </Section>
  );
}
