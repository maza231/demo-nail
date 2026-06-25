import Button from "@/components/ui/Button";
import { siteConfig, whatsappUrl, telUrl } from "@/data/siteConfig";

export default function BookingCTA() {
  return (
    <section className="bg-wine text-cream">
      <div className="container-max container-px py-16 text-center sm:py-20">
        <h2 className="mx-auto max-w-2xl text-3xl leading-tight text-cream sm:text-4xl">
          Pronta per le unghie dei tuoi sogni?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-cream/80">
          Prenota ora il tuo appuntamento. Scegli il canale che preferisci, ti
          rispondiamo il prima possibile.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={whatsappUrl()} variant="whatsapp" size="lg" external>
            💬 Prenota su WhatsApp
          </Button>
          <Button href={telUrl()} variant="outlineLight" size="lg">
            📞 Chiama ora
          </Button>
          <Button
            href={siteConfig.instagramUrl}
            variant="outlineLight"
            size="lg"
            external
          >
            Instagram
          </Button>
        </div>
      </div>
    </section>
  );
}
