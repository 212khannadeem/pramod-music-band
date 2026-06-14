"use client";
import { MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "../data/siteConfig";

export function FloatingActions() {
  const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hello Pramod Music Band, I would like to inquire about a live music performance. Event Type: Event Date: Location: Audience Size: Please share availability and pricing."
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4 rounded-full bg-black/70 p-2 shadow-glow backdrop-blur-xl md:bottom-8 md:right-8">
      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-primary text-black shadow-lg"
        aria-label="WhatsApp booking"
      >
        <MessageSquare className="h-6 w-6" />
      </a>
      <a
        href={`tel:${siteConfig.phone.replace(/[^+0-9]/g, "")}`}
        className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white shadow-lg"
        aria-label="Call now"
      >
        <Phone className="h-6 w-6" />
      </a>
    </div>
  );
}
