import Section, { SectionHeader } from "@/components/ui/Section";
import Card from "@/components/ui/Card";

type Review = {
  name: string;
  text: string;
};

// Recensioni PLACEHOLDER — sostituire con recensioni reali (Google/Instagram).
const reviews: Review[] = [
  {
    name: "Giulia M.",
    text: "Professionalità e ambiente accogliente. Le mie unghie non erano mai durate così a lungo!",
  },
  {
    name: "Sara P.",
    text: "Bravissima e super precisa. La nail art è esattamente come la sognavo. Consigliatissima!",
  },
  {
    name: "Martina R.",
    text: "Prenotare su WhatsApp è comodissimo. Esco sempre felice e con mani perfette.",
  },
];

export default function Testimonials() {
  return (
    <Section id="recensioni">
      <SectionHeader
        eyebrow="Recensioni"
        title="Cosa dicono le clienti"
        subtitle="La fiducia di chi torna ogni mese è la nostra soddisfazione più grande."
        center
      />

      <div className="grid gap-5 sm:grid-cols-3">
        {reviews.map((r) => (
          <Card key={r.name}>
            <div className="mb-3 text-blush" aria-label="5 stelle su 5">
              ★★★★★
            </div>
            <p className="text-sm leading-relaxed text-ink/80">“{r.text}”</p>
            <p className="mt-4 text-sm font-semibold text-wine">{r.name}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
