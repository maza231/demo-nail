import Image from "next/image";
import Button from "@/components/ui/Button";
import { siteConfig, whatsappUrl } from "@/data/siteConfig";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="container-max container-px grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-12 lg:py-28">
        {/* Testo */}
        <div className="max-w-xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-nude px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-mauve">
            ✦ {siteConfig.tagline}
          </p>
          <h1 className="text-4xl leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
            Unghie curate,
            <br />
            <span className="text-wine">bellezza su misura.</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink/70">
            Manicure, ricostruzione e nail art realizzate con passione e
            attenzione ai dettagli. Prenota il tuo appuntamento in pochi
            secondi.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={whatsappUrl()} variant="whatsapp" size="lg" external>
              💬 {siteConfig.primaryCTA}
            </Button>
            <Button href="#gallery" variant="outline" size="lg">
              {siteConfig.secondaryCTA}
            </Button>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
            <div>
              <dt className="font-display text-2xl text-wine">+500</dt>
              <dd className="text-xs text-ink/60">clienti felici</dd>
            </div>
            <div>
              <dt className="font-display text-2xl text-wine">5★</dt>
              <dd className="text-xs text-ink/60">recensioni medie</dd>
            </div>
            <div>
              <dt className="font-display text-2xl text-wine">8+</dt>
              <dd className="text-xs text-ink/60">anni di esperienza</dd>
            </div>
          </dl>
        </div>

        {/* Immagine */}
        <div className="relative">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-xl2 shadow-soft">
            <Image
              src="https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=80"
              alt="Esempio di nail design elegante"
              fill
              priority
              sizes="(max-width: 1024px) 80vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -left-2 hidden rounded-xl2 bg-white p-4 shadow-card sm:block">
            <p className="text-sm font-semibold text-wine">Prenoti in 1 minuto</p>
            <p className="text-xs text-ink/60">WhatsApp · Telefono · Instagram</p>
          </div>
        </div>
      </div>
    </section>
  );
}
