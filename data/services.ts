export type Service = {
  title: string;
  description: string;
  price: string;
  icon: string; // emoji semplice, nessuna dipendenza esterna
};

export const services: Service[] = [
  {
    title: "Manicure",
    description:
      "Cura completa delle mani con limatura, cuticole e smalto a lunga tenuta.",
    price: "da 20€",
    icon: "💅",
  },
  {
    title: "Ricostruzione gel",
    description:
      "Allungamento e rinforzo con gel di alta qualità per unghie naturali e resistenti.",
    price: "da 45€",
    icon: "✨",
  },
  {
    title: "Semipermanente",
    description:
      "Colore brillante che dura fino a 3 settimane, senza sbeccature.",
    price: "da 25€",
    icon: "🎨",
  },
  {
    title: "Nail Art",
    description:
      "Decorazioni personalizzate, dal minimal al più elaborato, su misura per te.",
    price: "da 5€",
    icon: "🌸",
  },
  {
    title: "Pedicure estetico",
    description:
      "Trattamento completo per piedi curati, morbidi e perfetti tutto l'anno.",
    price: "da 30€",
    icon: "🦶",
  },
  {
    title: "Refill & manutenzione",
    description:
      "Ritocco della ricostruzione per mantenere le unghie sempre impeccabili.",
    price: "da 35€",
    icon: "🔁",
  },
];
