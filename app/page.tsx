import { ArrowRight, Sparkles } from "lucide-react";
import { hero, about, services, featuredVideos, gallery, testimonials, trustFeatures } from "../data/content";
import { siteConfig } from "../data/siteConfig";
import { GallerySection } from "../components/GallerySection";
import { HeroSection } from "../components/HeroSection";
import { SectionHeading } from "../components/SectionHeading";
import { TestimonialsSlider } from "../components/TestimonialsSlider";
import { VideoEmbed } from "../components/VideoEmbed";
import { WhatsAppCta } from "../components/WhatsAppCta";
import { FloatingActions } from "../components/FloatingActions";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: "Pramod Music Band",
  url: siteConfig.siteUrl,
  description:
    "Pramod Music Band is a premium professional live music band from Bengaluru specializing in Bollywood, Kannada, Hindi and regional performances.",
  logo: `${siteConfig.siteUrl}/favicon.ico`,
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: siteConfig.phone,
      contactType: "Customer Service",
      areaServed: "IN"
    }
  ],
  sameAs: [
    "https://www.instagram.com/pramod.music",
    "https://www.facebook.com/pramodmusicband",
    "https://www.youtube.com/pramodmusicband"
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "180"
  }
};

export default function HomePage() {
  const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${siteConfig.whatsappMessage}`;

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <HeroSection
        headline={hero.headline}
        subheadline={hero.subheadline}
        description={hero.description}
        ctas={hero.ctas}
        heroImage={hero.image}
        logo={hero.logo}
      />

      <section id="about" className="py-24">
        <div className="container mx-auto grid gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="About the Artist"
              title={about.title}
              description={about.description}
            />
            <div className="space-y-5 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-xl">
              <p className="text-base leading-8 text-brand-muted">{about.story}</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {about.highlights.map((highlight) => (
                  <li key={highlight} className="rounded-3xl border border-white/10 bg-black/30 p-5 text-sm leading-7 text-white">
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {about.stats.map((stat) => (
              <div key={stat.label} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center shadow-glow">
                <p className="text-5xl font-semibold text-brand-primary">{stat.value}</p>
                <p className="mt-3 text-sm uppercase tracking-[0.32em] text-brand-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="py-24 bg-brand-surface">
        <div className="container mx-auto">
          <SectionHeading
            eyebrow="Services"
            title="Premium live music for every event format"
            description="Choose the perfect experience for weddings, corporate brand nights, college festivals, private celebrations and concert showcases."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="group overflow-hidden rounded-[2rem] border border-white/10 bg-black/40 p-6 shadow-glow transition hover:-translate-y-1 hover:border-brand-primary/40">
                <div className="relative mb-6 h-60 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-surface via-black to-brand-primary/15">
                  <img src={service.image} alt={service.title} className="h-full w-full object-cover" />
                </div>
                <p className="text-sm uppercase tracking-[0.28em] text-brand-accent">{service.category}</p>
                <h3 className="mt-4 text-2xl font-semibold text-white">{service.title}</h3>
                <p className="mt-4 text-brand-muted leading-7">{service.description}</p>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-brand-primary"
                >
                  Book This Service
                  <ArrowRight className="h-4 w-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="featured-videos" className="py-24">
        <div className="container mx-auto">
          <SectionHeading
            eyebrow="Featured Videos"
            title="Watch our live performances in action"
            description="Embedded concert recordings and festival highlights that showcase our energy, repertoire and production scale."
          />
          <div className="grid gap-6 xl:grid-cols-3">
            {featuredVideos.map((video) => (
              <VideoEmbed key={video.embedUrl} title={video.title} embedUrl={video.embedUrl} />
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="py-24">
        <div className="container mx-auto">
          <SectionHeading
            eyebrow="Performance Gallery"
            title="Gallery of stage moments and event highlights"
            description="Explore premium visual stories from weddings, festivals, corporate showcases and live concerts."
          />
          <GallerySection items={gallery} />
        </div>
      </section>

      <section id="testimonials" className="py-24 bg-brand-surface">
        <div className="container mx-auto">
          <SectionHeading
            eyebrow="Testimonials"
            title="What clients say about our live experiences"
            description="Verified reviews that reflect the trust, professionalism and emotional impact of our performances."
          />
          <TestimonialsSlider items={testimonials} />
        </div>
      </section>

      <section id="why-choose" className="py-24">
        <div className="container mx-auto">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="A premium music experience crafted for every celebration"
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {trustFeatures.map((feature) => (
              <div key={feature.title} className="rounded-[2rem] border border-white/10 bg-black/40 p-7 shadow-glow">
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-brand-primary/10 text-brand-primary">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-4 text-brand-muted leading-7">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhatsAppCta />

      <footer className="border-t border-white/10 bg-[#070707] py-12">
        <div className="container mx-auto grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">Pramod Music Band</p>
            <p className="mt-4 max-w-2xl text-base leading-8 text-brand-muted">
              Premium live music band from Bengaluru delivering Bollywood, rock fusion, Kannada and regional performances for weddings, corporate events and festivals.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm uppercase tracking-[0.26em] text-brand-muted">Contact</p>
                <p className="mt-3 text-white">{siteConfig.phone}</p>
                <p className="text-brand-muted">{siteConfig.email}</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.26em] text-brand-muted">Location</p>
                <p className="mt-3 text-white">{siteConfig.address}</p>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <p className="text-sm uppercase tracking-[0.26em] text-brand-muted">Quick Links</p>
              <ul className="mt-4 space-y-3 text-white">
                <li>
                  <a href="#about" className="hover:text-brand-primary">
                    About
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-brand-primary">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#featured-videos" className="hover:text-brand-primary">
                    Videos
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-brand-primary">
                    Gallery
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.26em] text-brand-muted">Social</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {siteConfig.siteUrl ? (
                  <>
                    <a href="https://www.instagram.com/pramod.music" target="_blank" rel="noreferrer" className="text-white hover:text-brand-primary">
                      Instagram
                    </a>
                    <a href="https://www.facebook.com/pramodmusicband" target="_blank" rel="noreferrer" className="text-white hover:text-brand-primary">
                      Facebook
                    </a>
                    <a href="https://www.youtube.com/pramodmusicband" target="_blank" rel="noreferrer" className="text-white hover:text-brand-primary">
                      YouTube
                    </a>
                  </>
                ) : null}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-8 text-center text-sm text-brand-muted">
          © {new Date().getFullYear()} Pramod Music Band. All rights reserved.
        </div>
      </footer>

      <FloatingActions />
    </main>
  );
}
