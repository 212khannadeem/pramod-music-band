"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

type HeroCta = {
  label: string;
  href: string;
  variant: string;
};

type HeroSectionProps = {
  headline: string;
  subheadline: string;
  description: string;
  ctas: HeroCta[];
  heroImage?: string;
  logo?: string;
};

export function HeroSection({ headline, subheadline, description, ctas, heroImage, logo }: HeroSectionProps) {
  return (
    <section id="home" className="hero-gradient relative overflow-hidden py-24 md:py-32">
      <div className="container mx-auto grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-3 rounded-full border border-brand-primary/20 bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.32em] text-brand-accent backdrop-blur-xl">
            Premium Live Music from Bengaluru
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl"
          >
            {headline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08 }}
            className="text-base uppercase tracking-[0.36em] text-brand-accent text-opacity-90 sm:text-lg"
          >
            {subheadline}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="max-w-3xl text-lg leading-8 text-brand-muted sm:text-xl"
          >
            {description}
          </motion.p>
          <div className="flex flex-wrap gap-4">
            {ctas.map((cta) => (
              <motion.a
                key={cta.label}
                href={cta.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className={`inline-flex items-center justify-center rounded-full px-7 py-4 text-sm font-semibold uppercase tracking-[0.22em] transition ${
                  cta.variant === "primary"
                    ? "bg-brand-primary text-black shadow-xl shadow-brand-primary/30"
                    : "border border-white/10 bg-white/5 text-white hover:border-brand-primary"
                }`}
              >
                {cta.label}
                {cta.variant === "primary" ? <ArrowRight className="ml-3 h-4 w-4" /> : null}
              </motion.a>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow"
            >
              <p className="text-4xl font-semibold text-brand-primary">250+</p>
              <p className="mt-2 text-sm uppercase tracking-[0.24em] text-brand-muted">Live Events</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow"
            >
              <p className="text-4xl font-semibold text-brand-primary">4.8</p>
              <p className="mt-2 text-sm uppercase tracking-[0.24em] text-brand-muted">Google Rating</p>
            </motion.div>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#0b0b0b] p-6 shadow-glow"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.18),_transparent_30%)]" />
          <div
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-cover bg-center"
            style={{
              backgroundImage: heroImage
                ? `url('${heroImage}')`
                : "url('/images/hero-performance.svg')",
            }}
          >
            {logo ? (
              <div className="absolute left-6 top-6 z-10 rounded-3xl border border-white/10 bg-black/60 p-3 shadow-xl shadow-black/20">
                <Image src={logo} alt="Pramod Music Band Logo" width={76} height={76} className="rounded-2xl object-contain" />
              </div>
            ) : null}
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-black/70 p-5">
              <p className="text-sm uppercase tracking-[0.26em] text-brand-accent">Locations</p>
              <p className="mt-3 text-lg text-white">Bengaluru • Karnataka • Destination Events</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/70 p-5">
              <p className="text-sm uppercase tracking-[0.26em] text-brand-accent">Genres</p>
              <p className="mt-3 text-lg text-white">Bollywood • Rock Fusion • Regional • Romantic</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
