"use client";

import { GalleryCategory } from "@/data/gallery";

type Props = {
  categories: GalleryCategory[];
  active: GalleryCategory;
  onChange: (category: GalleryCategory) => void;
};

export default function CategoryFilter({ categories, active, onChange }: Props) {
  return (
    <div className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
      {categories.map((cat) => {
        const isActive = cat === active;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onChange(cat)}
            aria-pressed={isActive}
            className={`shrink-0 snap-start rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              isActive
                ? "bg-wine text-cream"
                : "bg-white text-ink/70 hover:bg-nude"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
