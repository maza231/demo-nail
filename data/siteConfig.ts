/**
 * Punto UNICO per i dati del business.
 * Sostituisci i valori segnati con TODO con quelli reali della cliente.
 * Tutti i link delle CTA (WhatsApp, telefono, Instagram) vengono generati da qui.
 */

export const siteConfig = {
  businessName: "Bella Unghie Studio", // TODO: sostituire con il nome reale
  tagline: "Nail studio & beauty",
  websiteObjective:
    "Attirare nuove clienti, mostrare i nail design per categoria e rendere facilissimo prenotare via WhatsApp, social o telefono.",

  primaryCTA: "Prenota un appuntamento",
  secondaryCTA: "Vedi i nail design",

  // Numero in formato internazionale SENZA + e senza spazi (es. 39 per l'Italia).
  phoneNumber: "393000000000", // TODO: sostituire con il numero reale
  // Numero usato per WhatsApp (di solito uguale a phoneNumber).
  whatsappNumber: "393000000000", // TODO: sostituire con il numero WhatsApp reale

  instagramHandle: "bellaunghie.studio", // TODO: sostituire
  instagramUrl: "https://instagram.com/bellaunghie.studio", // TODO: sostituire

  email: "ciao@bellaunghie.it", // TODO: sostituire

  address: {
    street: "Via Roma 1", // TODO: sostituire
    city: "Milano", // TODO: sostituire
    cap: "20100", // TODO: sostituire
    mapsUrl: "https://maps.google.com/?q=Via+Roma+1+Milano", // TODO: sostituire
  },

  hours: [
    { days: "Lun – Ven", time: "9:00 – 19:00" },
    { days: "Sabato", time: "9:00 – 17:00" },
    { days: "Domenica", time: "Chiuso" },
  ],
} as const;

/** Messaggio precompilato per l'apertura della chat WhatsApp. */
const defaultWhatsappMessage =
  "Ciao! Vorrei prenotare un appuntamento 💅";

/** Costruisce un link WhatsApp con messaggio opzionale precompilato. */
export function whatsappUrl(message: string = defaultWhatsappMessage): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

/** Link telefonico cliccabile. */
export function telUrl(): string {
  return `tel:+${siteConfig.phoneNumber}`;
}

/** Numero di telefono formattato per la visualizzazione. */
export function displayPhone(): string {
  const n = siteConfig.phoneNumber;
  // 39 333 123 4567 -> +39 333 123 4567 (formattazione semplice e tollerante)
  if (n.startsWith("39")) {
    const rest = n.slice(2);
    return `+39 ${rest.replace(/(\d{3})(\d{3})(\d+)/, "$1 $2 $3")}`.trim();
  }
  return `+${n}`;
}
