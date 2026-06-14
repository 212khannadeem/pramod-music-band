import { ArrowRight } from "lucide-react";
import { siteConfig } from "../data/siteConfig";

export function WhatsAppCta() {
  const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${siteConfig.whatsappMessage}`;

  return (
    <section className="bg-brand-surface py-20">
      <div className="container mx-auto text-center">
        <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-10 shadow-glow backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">LET'S MAKE YOUR EVENT UNFORGETTABLE</p>
          <h2 className="mt-6 text-4xl font-semibold text-white sm:text-5xl">Book Pramod Music Band for weddings, corporate events, college festivals, and live concerts.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-brand-muted leading-8">
            Connect directly on WhatsApp for booking availability, pricing, and a custom performance plan tailored to your event.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-brand-primary px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-black shadow-xl shadow-brand-primary/25 hover:bg-brand-accent"
            >
              Book on WhatsApp
              <ArrowRight className="ml-3 h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
