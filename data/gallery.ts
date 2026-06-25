export type GalleryCategory =
  | "Tutte"
  | "Minimal"
  | "French"
  | "Gel"
  | "Nail Art"
  | "Eleganti"
  | "Stagionali"
  | "Sposa"
  | "Colorate";

export const galleryCategories: GalleryCategory[] = [
  "Tutte",
  "Minimal",
  "French",
  "Gel",
  "Nail Art",
  "Eleganti",
  "Stagionali",
  "Sposa",
  "Colorate",
];

export type GalleryItem = {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "Tutte">;
  /** Foto reale (Unsplash). Sostituibile con le foto della cliente in /public/images. */
  image: string;
  /** Breve descrizione mostrata sul retro della card (in corsivo). */
  description: string;
};

/**
 * Foto reali di nail design da Unsplash (gratuite, ottimizzate via next/image).
 * Per usare le foto reali della cliente: salva i file in /public/images
 * e sostituisci l'URL con il percorso locale (es. "/images/mia-foto.jpg").
 */
const ux = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

export const galleryItems: GalleryItem[] = [
  { id: "n1", title: "Nude elegante", category: "Minimal", image: ux("1604654894610-df63bc536371"), description: "Tonalità nude e finish satinato per un look discreto e raffinato, perfetto ogni giorno." },
  { id: "n2", title: "French classico", category: "French", image: ux("1632345031435-8727f6897d53"), description: "L'intramontabile french bianco: pulito, elegante e adatto a qualsiasi occasione." },
  { id: "n3", title: "Gel lucido", category: "Gel", image: ux("1610992015732-2449b76344bc"), description: "Gel ultra lucido a lunga tenuta, brillante per settimane senza ritocchi." },
  { id: "n4", title: "Fiori dipinti", category: "Nail Art", image: ux("1607779097040-26e80aa78e66"), description: "Decori floreali dipinti a mano, un piccolo capolavoro su ogni unghia." },
  { id: "n5", title: "Rosso passione", category: "Eleganti", image: ux("1519014816548-bf5fe059798b"), description: "Il rosso più intenso per un'allure sofisticata e sempre attuale." },
  { id: "n6", title: "Atmosfera invernale", category: "Stagionali", image: ux("1612817288484-6f916006741a"), description: "Nuance fredde e dettagli luccicanti ispirati alla magia dell'inverno." },
  { id: "n7", title: "Bianco sposa", category: "Sposa", image: ux("1522335789203-aabd1fc54bc9"), description: "Delicatezza e luce per il giorno più importante: un bianco da sogno." },
  { id: "n8", title: "Mix colorato", category: "Colorate", image: ux("1571290274554-6a2eaa771e5f"), description: "Un mix vivace di colori per chi ama farsi notare con allegria." },
  { id: "n9", title: "Linee minimal", category: "Minimal", image: ux("1604654894610-df63bc536371"), description: "Linee sottili e geometrie essenziali: il minimalismo che fa la differenza." },
  { id: "n10", title: "French invertito", category: "French", image: ux("1632345031435-8727f6897d53"), description: "Una rivisitazione moderna del french con la lunetta in evidenza." },
  { id: "n11", title: "Glitter gel", category: "Gel", image: ux("1598440947619-2c35fc9aa908"), description: "Gel arricchito di glitter per un effetto scintillante e luminoso." },
  { id: "n12", title: "Micro nail art", category: "Nail Art", image: ux("1625948515291-69613efd103f"), description: "Dettagli minuscoli e curatissimi per una nail art tutta da scoprire." },
];
