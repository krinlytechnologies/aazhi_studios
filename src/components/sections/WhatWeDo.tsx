"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRevealOnScroll } from "@/lib/useRevealOnScroll";

interface Service {
  title: string;
  description: string;
  highlights: string[];
}

const SERVICES: Service[] = [
  {
    title: "Space Planning",
    description:
      "Layouts that resolve flow, light, and function before a single material is chosen.",
    highlights: [
      "Circulation & zoning studies",
      "Daylight and sightline mapping",
      "Furniture layout & scale testing",
    ],
  },
  {
    title: "Residential Interiors",
    description:
      "End-to-end interior design for homes, from spatial planning to final styling.",
    highlights: [
      "Concept development & 3D visualisation",
      "Material, finish & lighting selection",
      "Turnkey execution & site supervision",
    ],
  },
  {
    title: "Commercial Interiors",
    description:
      "Thoughtful commercial spaces designed to balance brand identity, functionality, and a refined aesthetic.",
    highlights: [
      "Brand-led spatial storytelling",
      "Customer flow & acoustics planning",
      "Durable, maintenance-friendly finishes",
    ],
  },
  {
    title: "Bespoke Furniture & Styling",
    description: "Custom pieces and final styling that bring a space to its finished state.",
    highlights: [
      "Custom furniture design & detailing",
      "Soft furnishing & styling curation",
      "Final walkthrough & handover styling",
    ],
  },
];

/**
 * Desktop: a pinned deck of cards — each new card slides up over the last,
 * which settles back and dims to read as "underneath" the stack. Mobile skips
 * the pin/stack illusion entirely and just lists the cards in normal flow —
 * see the mobile ScrollTrigger lessons in CinematicExperience.tsx; a four-card
 * pinned deck isn't worth that risk when a plain stacked list already reads fine.
 */
export default function WhatWeDo() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Mobile's plain stacked list skips the pinned deck below, but a fully
  // static list reads as dead. A one-shot fade/rise reveal keeps it feeling
  // alive without the per-scroll-frame cost of the pinned desktop animation.
  useRevealOnScroll(mobileCardRefs, [], { translateY: 28, threshold: 0.2 });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const cards = cardRefs.current.filter((el): el is HTMLDivElement => Boolean(el));
    if (!section || cards.length !== SERVICES.length) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        // "all" guarantees this callback runs immediately regardless of starting
        // breakpoint — without it, gsap.matchMedia never calls back at all when
        // every listed query starts false (e.g. a narrow viewport that's never
        // >=768px), so the desktop-only setup below would silently never run.
        all: "all",
        reduced: "(prefers-reduced-motion: reduce)",
        desktop: "(min-width: 768px)",
      },
      (context) => {
        const { reduced, desktop } = context.conditions as { reduced: boolean; desktop: boolean };

        // Mobile renders a plain stacked list (see JSX) — nothing to animate here.
        if (!desktop || reduced) return;

        gsap.set(cards[0], { yPercent: 0, scale: 1, filter: "brightness(1)" });
        gsap.set(cards.slice(1), { yPercent: 100 });

        const stackTl = gsap.timeline({ paused: true });
        const segment = 1 / (cards.length - 1);

        cards.forEach((card, i) => {
          if (i === 0) return;
          const start = (i - 1) * segment;
          stackTl.fromTo(
            card,
            { yPercent: 100 },
            { yPercent: 0, duration: segment, ease: "none" },
            start
          );
          stackTl.to(
            cards[i - 1],
            { scale: 0.92, filter: "brightness(0.55)", duration: segment, ease: "none" },
            start
          );
        });
        stackTl.progress(0);

        const st = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: `+=${(cards.length - 1) * 100}%`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => stackTl.progress(self.progress),
          onRefresh: (self) => stackTl.progress(self.progress),
        });

        return () => {
          st.kill();
          stackTl.kill();
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section id="what-we-do" className="texture-linen">
      {/* Desktop: pinned, stacking deck of cards. */}
      <div ref={sectionRef} className="relative hidden h-screen w-full overflow-hidden md:block">
        {SERVICES.map((service, i) => (
          <div
            key={service.title}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="absolute inset-0 flex items-center texture-linen"
            style={{ transformOrigin: "center top" }}
          >
            <div className="container-editorial grid w-full items-center gap-14 lg:grid-cols-2">
              <div>
                <p className="eyebrow text-brown/60">
                  {String(i + 1).padStart(2, "0")} — What We Do
                </p>
                <h3 className="heading-display mt-4 text-4xl text-brown sm:text-5xl">
                  {service.title}
                </h3>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-charcoal/75">
                  {service.description}
                </p>
              </div>
              <div className="relative flex aspect-[4/3] flex-col justify-center overflow-hidden rounded-sm bg-charcoal px-10 py-10 text-ivory shadow-xl">
                <span className="heading-display text-6xl text-terracotta/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <ul className="mt-6 flex flex-col gap-4">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base text-ivory/85">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-terracotta" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile: plain stacked list, no pin. */}
      <div className="section md:hidden">
        <div className="container-editorial">
          <p className="eyebrow text-brown/60">What We Do</p>
          <h2 className="heading-display mt-4 text-4xl text-brown">
            A full-service design practice.
          </h2>
        </div>
        <div className="container-editorial mt-12 flex flex-col gap-14">
          {SERVICES.map((service, i) => (
            <div
              key={service.title}
              ref={(el) => {
                mobileCardRefs.current[i] = el;
              }}
            >
              <p className="eyebrow text-brown/60">
                {String(i + 1).padStart(2, "0")} — What We Do
              </p>
              <h3 className="heading-display mt-3 text-3xl text-brown">{service.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-charcoal/75">
                {service.description}
              </p>
              <div className="relative mt-6 flex flex-col overflow-hidden rounded-sm bg-charcoal px-7 py-8 text-ivory">
                <span className="heading-display text-4xl text-terracotta/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <ul className="mt-5 flex flex-col gap-3">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-ivory/85">
                      <span aria-hidden className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-terracotta" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
