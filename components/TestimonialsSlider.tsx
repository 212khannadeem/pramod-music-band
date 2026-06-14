"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

type TestimonialsSliderProps = {
  items: Testimonial[];
};

export function TestimonialsSlider({ items }: TestimonialsSliderProps) {
  const [index, setIndex] = useState(0);
  const active = items[index];

  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-xl">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.30em] text-brand-accent">Trusted by audiences</p>
          <div className="mt-3 flex gap-1 text-brand-accent">
            {[...Array(5)].map((_, idx) => (
              <Star key={idx} className="h-5 w-5" />
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev - 1 + items.length) % items.length)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white transition hover:bg-white/10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % items.length)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white transition hover:bg-white/10"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
      <blockquote className="space-y-6 text-brand-muted">
        <p className="text-xl leading-9 text-white">“{active.quote}”</p>
        <footer>
          <p className="text-base font-semibold text-white">{active.name}</p>
          <p className="text-sm text-brand-muted">{active.role}</p>
        </footer>
      </blockquote>
    </div>
  );
}
