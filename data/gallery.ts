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
};

/**
 * Foto reali di nail design da Unsplash (gratuite, ottimizzate via next/image).
 * Per usare le foto reali della cliente: salva i file in /public/images
 * e sostituisci l'URL con il percorso locale (es. "/images/mia-foto.jpg").
 */
const ux = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

export const galleryItems: GalleryItem[] = [
  { id: "n1", title: "Nude elegante", category: "Minimal", image: ux("1604654894610-df63bc536371") },
  { id: "n2", title: "French classico", category: "French", image: ux("1632345031435-8727f6897d53") },
  { id: "n3", title: "Gel lucido", category: "Gel", image: ux("1610992015732-2449b76344bc") },
  { id: "n4", title: "Fiori dipinti", category: "Nail Art", image: ux("1607779097040-26e80aa78e66") },
  { id: "n5", title: "Rosso passione", category: "Eleganti", image: ux("1519014816548-bf5fe059798b") },
  { id: "n6", title: "Atmosfera invernale", category: "Stagionali", image: ux("1612817288484-6f916006741a") },
  { id: "n7", title: "Bianco sposa", category: "Sposa", image: ux("1522335789203-aabd1fc54bc9") },
  { id: "n8", title: "Mix colorato", category: "Colorate", image: ux("1571290274554-6a2eaa771e5f") },
  { id: "n9", title: "Linee minimal", category: "Minimal", image: ux("1604654894610-df63bc536371") },
  { id: "n10", title: "French invertito", category: "French", image: ux("1632345031435-8727f6897d53") },
  { id: "n11", title: "Glitter gel", category: "Gel", image: ux("1598440947619-2c35fc9aa908") },
  { id: "n12", title: "Micro nail art", category: "Nail Art", image: ux("1625948515291-69613efd103f") },
];
