"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

type GalleryItem = {
  title: string;
  category: string;
  src: string;
};

type GallerySectionProps = {
  items: GalleryItem[];
};

export function GallerySection({ items }: GallerySectionProps) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((item) => item.category)))],
    [items]
  );
  const [activeTab, setActiveTab] = useState("All");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered =
    activeTab === "All" ? items : items.filter((item) => item.category === activeTab);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveTab(category)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              activeTab === category
                ? "border-brand-primary bg-brand-primary/15 text-brand-primary"
                : "border-white/10 bg-white/5 text-brand-muted hover:border-brand-primary hover:text-brand-primary"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setLightbox(item)}
            className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-4 text-left transition hover:-translate-y-1 hover:border-brand-primary/50"
          >
            <div className="relative h-56 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-surface via-black to-brand-primary/10">
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover opacity-95 transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="mt-4">
              <p className="text-sm uppercase tracking-[0.28em] text-brand-accent">{item.category}</p>
              <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
            </div>
          </button>
        ))}
      </div>

      {lightbox ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-5 backdrop-blur-xl">
          <div className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#070707] shadow-glow">
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute right-4 top-4 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-black/60 text-white"
            >
              <X className="h-6 w-6" />
            </button>
            <div className="relative aspect-[16/9] bg-[#111]">
              <Image src={lightbox.src} alt={lightbox.title} fill className="object-cover" />
            </div>
            <div className="space-y-3 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-brand-accent">{lightbox.category}</p>
              <h3 className="text-3xl font-semibold text-white">{lightbox.title}</h3>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
