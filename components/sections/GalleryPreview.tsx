"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/Section";
import CategoryFilter from "@/components/ui/CategoryFilter";
import Button from "@/components/ui/Button";
import {
  galleryCategories,
  galleryItems,
  GalleryCategory,
} from "@/data/gallery";
import { whatsappUrl } from "@/data/siteConfig";

export default function GalleryPreview() {
  const [active, setActive] = useState<GalleryCategory>("Tutte");
  const [flipped, setFlipped] = useState<string | null>(null);

  const items = useMemo(
    () =>
      active === "Tutte"
        ? galleryItems
        : galleryItems.filter((i) => i.category === active),
    [active]
  );

  return (
    <section id="gallery" className="bg-nude/40 py-16 sm:py-20 lg:py-24">
      <div className="container-max container-px">
        <SectionHeader
          eyebrow="Gallery"
          title="I nostri nail design"
          subtitle="Lasciati ispirare e scegli il tuo prossimo look. Sfoglia per categoria."
          center
        />

        <div className="mb-8">
          <CategoryFilter
            categories={galleryCategories}
            active={active}
            onChange={setActive}
          />
        </div>

        <p className="mb-6 text-center text-sm text-ink/60">
          Tocca un&apos;immagine per scoprirne i dettagli.
        </p>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {items.map((item) => {
            const isFlipped = flipped === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFlipped(isFlipped ? null : item.id)}
                aria-pressed={isFlipped}
                aria-label={`${item.title}. Tocca per ${
                  isFlipped ? "vedere la foto" : "leggere la descrizione"
                }`}
                className="flip-perspective group relative block aspect-[4/5] w-full rounded-xl2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
              >
                <div
                  className={`flip-inner relative h-full w-full ${
                    isFlipped ? "is-flipped" : ""
                  }`}
                >
                  {/* Fronte: foto */}
                  <figure className="flip-face absolute inset-0 overflow-hidden rounded-xl2 bg-white shadow-card">
                    <Image
                      src={item.image}
                      alt={`${item.title} – ${item.category}`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-ink/70 to-transparent p-3 text-xs font-medium text-cream">
                      <span className="opacity-0 transition-opacity group-hover:opacity-100">
                        {item.title}
                      </span>
                      <span aria-hidden className="text-base leading-none">
                        ↻
                      </span>
                    </figcaption>
                  </figure>

                  {/* Retro: descrizione in corsivo */}
                  <div className="flip-face flip-back absolute inset-0 flex flex-col justify-center rounded-xl2 bg-nude p-4 text-center shadow-card">
                    <h3 className="font-display text-sm font-semibold text-ink sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs italic leading-relaxed text-ink/70 sm:text-sm">
                      {item.description}
                    </p>
                    <span className="mt-3 text-[11px] font-medium uppercase tracking-wide text-ink/50">
                      Tocca per tornare
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Button
            href={whatsappUrl("Ciao! Ho visto la gallery e vorrei prenotare 💅")}
            variant="primary"
            size="lg"
            external
          >
            Mi piace! Voglio prenotare
          </Button>
        </div>
      </div>
    </section>
  );
}
