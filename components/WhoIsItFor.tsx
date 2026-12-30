"use client";

import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import {
  Briefcase,
  Heart,
  Users,
  UserCheck,
  Globe,
  Sparkles,
  ArrowRight,
} from "lucide-react";

interface PersonaCard {
  number: string;
  badge: string;
  title: string;
  subtitle: string;
  icon: typeof Briefcase;
  description: string;
  highlights: string[];
  ctaText: string;
  href: string;
}

export default function WhoIsItFor() {
  const personas: PersonaCard[] = [
    {
      number: "01",
      badge: "EXECUTIVE & LEADERSHIP",
      title: "Corporate Leaders & Founders",
      subtitle: "Executive Presence & Public Stature",
      icon: Briefcase,
      description:
        "Designed for C-suite executives, keynote speakers, founders, and public personalities who need their outward image to command respect and project authority.",
      highlights: [
        "Public speaking posture & stage deportment",
        "Executive board & keynote wardrobe curation",
        "Harmonized grooming & face-framing proportion",
      ],
      ctaText: "Explore Executive Styling",
      href: "/image-styling#coaching",
    },
    {
      number: "02",
      badge: "BRIDAL COUTURE",
      title: "The Bride & Groom",
      subtitle: "Bespoke Milestone Couture",
      icon: Heart,
      description:
        "For couples seeking bespoke, heirloom-grade wedding couture tailored precisely to their silhouettes, ceremonies, and couple color harmony.",
      highlights: [
        "Signature Phera lehenga & raw silk sherwani design",
        "Couple palette & texture synchronization",
        "Private champagne fitting suites & on-day dressing ease",
      ],
      ctaText: "Explore Bridal & Groom Styling",
      href: "/celebrations",
    },
    {
      number: "03",
      badge: "FAMILY HARMONY",
      title: "Parents & Immediate Family",
      subtitle: "Synchronized Dignity Across Ceremonies",
      icon: Users,
      description:
        "For parents of the bride or groom and immediate families seeking cohesive, regal aesthetics without color clashes or visual competition.",
      highlights: [
        "Age-appropriate silhouettes tailored for all body types",
        "Heirloom handloom sarees & structured bandhgalas",
        "Unified family color stories across multi-day events",
      ],
      ctaText: "Explore Family Styling",
      href: "/family",
    },
    {
      number: "04",
      badge: "LIFESTYLE TRANSFORMATION",
      title: "Personal Style Reinvention",
      subtitle: "Daily Self-Worth & Capsule Architecture",
      icon: UserCheck,
      description:
        "For individuals undergoing a career transition, milestone life change, or seeking to permanently eliminate daily dressing fatigue with renewed confidence.",
      highlights: [
        "Seasonal color profiling & body silhouette analysis",
        "Closet audit, edit & bespoke capsule curation",
        "Effortless regular daily life & social confidence",
      ],
      ctaText: "Explore Style Transformation",
      href: "/image-styling#transformation",
    },
    {
      number: "05",
      badge: "GLOBAL & DESTINATION",
      title: "NRIs & International Entourage",
      subtitle: "Remote Time-Zone Curation & Arrival Suites",
      icon: Globe,
      description:
        "For global clients residing in the USA, UK, UAE, Canada, and international guests attending Indian destination weddings requiring seamless remote styling.",
      highlights: [
        "Remote time-zone consultations & digital lookbooks",
        "Pre-draped fusion ensembles for international guests",
        "Express arrival fitting suites & destination delivery",
      ],
      ctaText: "Explore NRI Styling",
      href: "/nri-styling",
    },
    {
      number: "06",
      badge: "SACRED RITUALS",
      title: "Milestones & Festive Soirées",
      subtitle: "GodBharai, Maternity & Festivals",
      icon: Sparkles,
      description:
        "For women and families celebrating sacred Godbharai baby showers, luxury maternity portraiture, Roka rituals, or Diwali festive gala gatherings.",
      highlights: [
        "Ergonomic, lightweight drape customization for expectant mothers",
        "Auspicious pure Kanjeevaram & Banarasi silks",
        "Festive capsule curation for high-profile galas",
      ],
      ctaText: "Explore Celebration Collections",
      href: "/celebrations",
    },
  ];

  return (
    <section className="w-full bg-silk py-24 lg:py-32 px-6 lg:px-12 border-b border-border-main relative overflow-hidden">
      {/* Subtle ambient silk glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-160 h-160 bg-champagne-light/25 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-16 lg:space-y-20">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pearl border border-border-main text-text-gold text-xs uppercase tracking-[0.18em] font-medium shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-text-gold" />
            <span>Audience Alignment</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-text-primary leading-tight font-normal">
            Who Is It For?
          </h2>

          <div className="gold-rule mx-auto" />

          <p className="font-sans text-base sm:text-lg text-text-secondary font-light leading-relaxed max-w-2xl mx-auto">
            Our styling journeys are designed around your specific life chapter. Discover your profile below and see how Nehal architects your personal poise or celebration harmony.
          </p>
        </div>

        {/* 6 Persona Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {personas.map((persona, index) => {
            const Icon = persona.icon;
            return (
              <FadeIn
                key={persona.number}
                delay={index * 100}
                className="card bg-pearl/90 p-8 sm:p-10 border border-border-main flex flex-col justify-between group hover:border-border-gold transition-all duration-500 hover:shadow-[0_15px_45px_rgba(63,58,50,0.08)] hover:-translate-y-1"
              >
                <div className="space-y-6">
                  {/* Top Bar: Number & Icon */}
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl text-text-gold font-light tracking-wider">
                      {persona.number}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-warm-white border border-border-main flex items-center justify-center text-text-gold group-hover:bg-text-primary group-hover:text-silk transition-colors duration-300">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Badge & Title */}
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-text-gold font-medium block">
                      {persona.badge}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-text-primary group-hover:text-text-gold transition-colors leading-snug">
                      {persona.title}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.14em] text-text-muted font-medium">
                      {persona.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-xs sm:text-sm text-text-secondary font-light leading-relaxed">
                    {persona.description}
                  </p>

                  {/* Bullet Highlights */}
                  <div className="space-y-2.5 pt-4 border-t border-border-soft">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-text-primary font-medium block">
                      Key Transformation Focus:
                    </span>
                    <ul className="space-y-2">
                      {persona.highlights.map((highlight, hIndex) => (
                        <li
                          key={hIndex}
                          className="flex items-start gap-2 text-xs text-text-secondary font-light leading-relaxed"
                        >
                          <span className="text-text-gold mt-0.5">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Action Link */}
                <div className="pt-8 mt-6 border-t border-border-soft/60">
                  <Link
                    href={persona.href}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-text-gold group-hover:text-text-primary font-medium transition-colors"
                  >
                    <span>{persona.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </Link>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Bottom Reassurance Banner */}
        <div className="p-8 sm:p-10 rounded-2xl bg-warm-white/70 border border-border-main text-center space-y-4 max-w-3xl mx-auto">
          <h4 className="font-serif text-2xl text-text-primary">
            Not sure which styling track fits your situation?
          </h4>
          <p className="text-xs sm:text-sm text-text-secondary font-light leading-relaxed max-w-xl mx-auto">
            We offer bespoke discovery consultations to assess your exact timeline, wardrobe objectives, and personal style aspirations.
          </p>
          <div className="pt-2">
            <Link href="/contact" className="button-primary text-xs py-3 px-8">
              Schedule A Discovery Call
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

