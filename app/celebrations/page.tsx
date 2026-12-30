import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import ProcessSection from "@/components/ProcessSection";
import { categories } from "@/data/categories";
import { Sparkles, ArrowRight, Calendar, CheckCircle } from "lucide-react";

export const metadata = {
  title: "The Celebration Collections & Occasion Styling Atelier | Nehal Jhavveri",
  description:
    "Bespoke bridal couture, groom tailoring, synchronized family styling, and auspicious ceremony curation by Nehal Jhavveri. Commencing 3 months before your event.",
};

export default function CelebrationsPage() {
  // Exclude duplicate maternity slug and aggregate wedding wrapper slug to show each individual celebration item
  const celebrationItems = categories.filter(
    (c) => !["maternity-styling", "wedding"].includes(c.slug)
  );

  return (
    <div className="min-h-screen bg-ivory text-text-primary selection:bg-champagne selection:text-text-primary">
      {/* 1. Hero Section (2-Column Layout, 9:16 Media First on Mobile) */}
      <section className="relative overflow-hidden bg-linear-to-b from-silk via-ivory to-warm-white py-12 lg:py-20 border-b border-border-main">
        {/* Subtle Ambient Silk Radial Glow */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-champagne-light/35 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-silk/80 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Media Column (9:16 Portrait Media, First on Mobile) */}
            <div className="order-1 lg:order-2 lg:col-span-6 flex justify-center w-full">
              <div className="relative w-full max-w-[320px] sm:max-w-90 md:max-w-100 aspect-9/16 image-frame shadow-[0_20px_60px_rgba(63,58,50,0.12)] border border-border-main bg-warm-white group">
                <video
                  src="/nehal/bride-1.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-linear-to-t from-text-primary/35 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6 text-white text-center">
                  <span className="text-[11px] uppercase tracking-[0.2em] font-light text-champagne-light drop-shadow-sm">
                    3-Month Advance Occasion Styling Protocol
                  </span>
                </div>
              </div>
            </div>

            {/* Content Column (Second on Mobile, Left on Desktop) */}
            <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 lg:space-y-8">
              <FadeIn delay={100} className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pearl border border-border-main text-text-gold text-xs uppercase tracking-[0.18em] font-medium shadow-xs">
                  <Sparkles className="w-3.5 h-3.5 text-text-gold" />
                  <span>Occasion & Wedding Stylist</span>
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-text-primary leading-[1.02] font-normal tracking-tight">
                  The Celebration <br className="hidden sm:inline" />
                  <span className="italic font-light">Atelier & Collections.</span>
                </h1>
              </FadeIn>

              <div className="gold-rule mx-auto lg:mx-0" />

              <FadeIn delay={300}>
                <p className="font-sans text-base lg:text-lg text-text-secondary font-light leading-relaxed max-w-xl">
                  From bespoke bridal couture and regal groom tailoring to synchronized family palettes and auspicious milestone ceremonies—we architect unforgettable visual presence for life&apos;s most cherished celebrations, commencing 3 months in advance.
                </p>
              </FadeIn>

              <FadeIn delay={500} className="pt-2 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                <Link href="/contact" className="button-primary w-full sm:w-auto text-center">
                  Schedule Occasion Consultation
                </Link>
                <a href="#collections" className="button-secondary w-full sm:w-auto text-center">
                  Explore Collections
                </a>
              </FadeIn>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Philosophy & Occasion Protocol Statement */}
      <section className="w-full bg-pearl py-20 lg:py-28 px-6 lg:px-12 border-b border-border-main">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-silk border border-border-main text-text-gold text-xs uppercase tracking-[0.18em] font-medium shadow-xs">
            <Calendar className="w-3.5 h-3.5 text-text-gold" />
            <span>3-Month Advance Protocol</span>
          </div>
          <h2 className="font-serif italic text-3xl sm:text-4xl lg:text-5xl text-text-primary leading-relaxed">
            &ldquo;Occasion styling is not merely dressing for an event; it is translating your heritage, joy, and individual stature into an unforgettable visual symphony.&rdquo;
          </h2>
          <div className="gold-rule mx-auto" />
          <p className="font-sans text-base text-text-secondary font-light leading-relaxed max-w-2xl mx-auto">
            Commencing 3 months before your celebration, Nehal Jhavveri coordinates every detail—from color profiling, artisan fabric sourcing, and couple synchronization to private champagne fittings and on-day styling ease.
          </p>
        </div>
      </section>

      {/* 3. Detailed Collections Breakdown */}
      <section id="collections" className="w-full py-24 lg:py-32 px-6 lg:px-12 bg-ivory border-b border-border-main scroll-mt-20">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] text-text-gold font-medium">
              Curated Occasion Collections
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-text-primary">
              All Celebration Styling Collections
            </h2>
            <div className="gold-rule mx-auto" />
            <p className="text-xs sm:text-sm text-text-secondary font-light">
              Explore each bespoke collection below. Every journey is customized for sacred traditions, contemporary flair, and complete family harmony.
            </p>
          </div>

          <div className="space-y-24">
            {celebrationItems.map((category, index) => {
              const isEven = index % 2 === 1;
              return (
                <div
                  key={category.slug}
                  id={category.slug}
                  className="scroll-mt-28"
                >
                  <FadeIn className="card-editorial p-8 sm:p-12 lg:p-16 bg-silk">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                      
                      {/* Text Column */}
                      <div className={`space-y-6 ${isEven ? "lg:col-span-7 lg:order-2" : "lg:col-span-7 lg:order-1"}`}>
                        {category.tagline && (
                          <div className="flex items-center gap-4">
                            <span className="text-[11px] uppercase tracking-[0.2em] text-text-gold font-medium">
                              {category.tagline}
                            </span>
                          </div>
                        )}

                        <h3 className="font-serif text-3xl sm:text-4xl text-text-primary">
                          {category.title}
                        </h3>

                        <p className="font-sans text-base text-text-secondary font-light leading-relaxed">
                          {category.manifesto}
                        </p>

                        {/* Signature Ensembles & Products */}
                        {category.products && category.products.length > 0 && (
                          <div className="space-y-3 pt-2">
                            <h4 className="text-xs uppercase tracking-[0.16em] text-text-primary font-semibold flex items-center gap-2">
                              <Sparkles className="w-3.5 h-3.5 text-text-gold" />
                              <span>Signature Ensembles & Silhouettes:</span>
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {category.products.map((product, pIndex) => (
                                <div key={pIndex} className="p-3.5 rounded-xl bg-warm-white/70 border border-border-soft space-y-1">
                                  <span className="block font-serif text-sm text-text-primary font-medium">
                                    {product.name}
                                  </span>
                                  <span className="block text-xs text-text-secondary font-light leading-relaxed">
                                    {product.description}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Styling Deliverables & Services */}
                        {category.services && category.services.length > 0 && (
                          <div className="space-y-3 pt-2">
                            <h4 className="text-xs uppercase tracking-[0.16em] text-text-primary font-semibold">
                              Bespoke Styling Deliverables & Journey:
                            </h4>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {category.services.map((service, sIndex) => (
                                <li key={sIndex} className="flex items-start gap-2.5 text-xs text-text-secondary font-light">
                                  <span className="text-text-gold mt-0.5">•</span>
                                  <div>
                                    <span className="font-medium text-text-primary">{service.title}: </span>
                                    <span>{service.description}</span>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="pt-4 flex flex-wrap items-center gap-4">
                          <Link
                            href={`/${category.slug}`}
                            className="button-primary text-xs py-2.5! px-6! inline-flex items-center gap-2 group"
                          >
                            <span>Explore {category.title} Details</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                          </Link>
                          <Link
                            href="/contact"
                            className="button-secondary text-xs py-2.5! px-6!"
                          >
                            Book Consultation
                          </Link>
                        </div>
                      </div>

                      {/* Image / Video Column */}
                      <div className={`flex justify-center ${isEven ? "lg:col-span-5 lg:order-1" : "lg:col-span-5 lg:order-2"}`}>
                        <div className="relative aspect-4/5 w-full max-w-sm image-frame shadow-[0_15px_45px_rgba(63,58,50,0.08)] border border-border-main bg-warm-white overflow-hidden group">
                          {category.heroVideo ? (
                            <video
                              src={category.heroVideo}
                              autoPlay
                              muted
                              loop
                              playsInline
                              preload="auto"
                              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                            />
                          ) : (
                            <Image
                              src={category.heroVideoOrImage}
                              alt={category.title}
                              fill
                              className="object-cover transition-transform duration-1000 group-hover:scale-105"
                              sizes="(max-width: 768px) 100vw, 360px"
                            />
                          )}
                          <div className="absolute inset-0 bg-text-primary/0 group-hover:bg-text-primary/10 transition-colors duration-500" />
                        </div>
                      </div>

                    </div>
                  </FadeIn>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive Methodology Component */}
      <ProcessSection />

      {/* 5. Consultation CTA Banner */}
      <section className="w-full bg-linear-to-br from-silk via-[#F8F2E7] to-champagne-light py-24 lg:py-32 px-6 lg:px-12 text-center border-t border-border-main">
        <FadeIn className="max-w-3xl mx-auto space-y-8">
          <span className="text-xs uppercase tracking-[0.2em] text-text-gold font-medium">
            Private Atelier Curation
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-text-primary leading-tight">
            Reserve Your Celebration Styling.
          </h2>
          <div className="gold-rule mx-auto" />
          <p className="text-base sm:text-lg text-text-secondary font-light leading-relaxed max-w-2xl mx-auto">
            Occasion styling commences 3 months prior to your event to ensure bespoke craftsmanship, relaxed champagne fittings, and effortless coordination.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Link
              href="/contact"
              className="button-primary"
            >
              Schedule Occasion Discovery
            </Link>
            <Link
              href="/image-styling"
              className="button-secondary"
            >
              Explore Image Styling Programs
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}

