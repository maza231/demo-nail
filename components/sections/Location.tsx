import Section, { SectionHeader } from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { siteConfig, telUrl, displayPhone } from "@/data/siteConfig";

export default function Location() {
  return (
    <Section id="dove-siamo" muted>
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeader
            eyebrow="Dove siamo"
            title="Vieni a trovarci"
            subtitle="Ti aspettiamo nel nostro studio. Per qualsiasi informazione siamo a un messaggio di distanza."
          />

          <div className="space-y-4 text-sm text-ink/80">
            <p className="flex items-start gap-3">
              <span aria-hidden>📍</span>
              <span>
                {siteConfig.address.street}, {siteConfig.address.cap}{" "}
                {siteConfig.address.city}
              </span>
            </p>
            <p className="flex items-start gap-3">
              <span aria-hidden>📞</span>
              <a href={telUrl()} className="hover:text-wine">
                {displayPhone()}
              </a>
            </p>
            <div className="flex items-start gap-3">
              <span aria-hidden>🕒</span>
              <ul className="space-y-1">
                {siteConfig.hours.map((h) => (
                  <li key={h.days} className="flex gap-3">
                    <span className="w-24 font-medium text-ink">{h.days}</span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={siteConfig.address.mapsUrl} variant="primary" external>
              Apri in Google Maps
            </Button>
            <Button href={telUrl()} variant="outline">
              Chiama ora
            </Button>
          </div>
        </div>

        <div className="aspect-[4/3] overflow-hidden rounded-xl2 border border-white/60 shadow-card">
          <iframe
            title="Mappa dello studio"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              `${siteConfig.address.street}, ${siteConfig.address.cap} ${siteConfig.address.city}`
            )}&output=embed`}
            className="h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </Section>
  );
}
