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

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {items.map((item) => (
            <figure
              key={item.id}
              className="group relative aspect-[4/5] overflow-hidden rounded-xl2 bg-white shadow-card"
            >
              <Image
                src={item.image}
                alt={`${item.title} – ${item.category}`}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-3 text-xs font-medium text-cream opacity-0 transition-opacity group-hover:opacity-100">
                {item.title}
              </figcaption>
            </figure>
          ))}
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
