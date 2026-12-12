import { useRef } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import { highlights } from "../constants";
import { gsap, useGSAP } from "../lib/gsap";
import { useVelocitySkew } from "../lib/motion";
import TextZoo from "../components/TextZoo";

const QuoteBand = () => {
  const sectionRef = useRef(null);
  const wallRef = useRef(null);
  useVelocitySkew(wallRef, { max: 2, factor: 0.035 });

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      const lines = gsap.utils.toArray(".quote-line", section);

      const mm = gsap.matchMedia();
      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          reduced: "(prefers-reduced-motion: reduce)",
          small: "(max-width: 767px)",
        },
        (ctx) => {
          const { motion, small } = ctx.conditions;

          if (motion) {
            lines.forEach((line, i) => {
              const dir = i % 2 === 0 ? 1 : -1;
              const distance = small
                ? 4 + ((i * 5) % 6)
                : 10 + ((i * 7) % 22);
              gsap.fromTo(
                line,
                { xPercent: dir * distance, autoAlpha: 0.2 },
                {
                  xPercent: dir * -distance,
                  autoAlpha: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: line,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                  },
                }
              );
            });
          }
          // reduced motion: lines stay static and fully visible
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative overflow-hidden rounded-t-4xl bg-primary px-10 py-24 md:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_115%,rgba(207,163,85,0.07),transparent_50%)]"
        aria-hidden
      />

      {/* Kicker */}
      <div className="mb-8 flex flex-col gap-4 border-b border-black/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <p className="flex items-center gap-3 text-xs font-light uppercase tracking-[0.45em] text-black/55">
          <Icon
            icon="mdi:star-four-points"
            className="h-4 w-4 text-[color:var(--color-gold)]"
            aria-hidden
          />
          Numbers, not adjectives
        </p>
        <p className="font-amiamie-round text-sm tracking-wide text-black/45 sm:text-right">
          <span className="text-[color:var(--color-gold)]">
            {String(highlights.length).padStart(2, "00")}
          </span>
          <span className="mx-2 text-black/25">/</span>
          receipts from shipped work
        </p>
      </div>

      {/* Highlight wall */}
      <div className="relative" ref={wallRef}>
        {highlights.map((h, i) => (
          <figure
            key={h.id}
            className={`quote-line py-5 md:py-6 ${
              i > 0 ? "border-t border-black/5" : ""
            }`}
          >
            <blockquote className="flex items-baseline justify-center gap-3 md:gap-5">
              <p className="font-amiamie text-[clamp(1.35rem,3.2vw,2.6rem)] font-light leading-snug text-black/90">
                <span className="font-semibold text-[color:var(--color-gold)]">
                  {h.stat}
                </span>{" "}
                {h.label}
              </p>
            </blockquote>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default QuoteBand;
