import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

export default function RelatedLayouts({
  tag = "Explore More Options",
  title = "Compare Other Kitchen Layouts &",
  italicWord = "Matching Interiors",
  alternatives = [],
  interior,
  pillar = {
    label: "All Modular Kitchen Designs",
    href: "/modular-kitchen/",
    cue: "Compare materials, shutter finishes, hardware tiers, and buyer FAQs side by side.",
  },
}) {
  return (
    <section
      className="bg-cream py-24 lg:py-28 border-t border-border"
      aria-labelledby="related-layouts-title"
    >
      <Container>
        <SectionHeading
          id="related-layouts-title"
          tag={tag}
          title={title}
          italicWord={italicWord}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {alternatives.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between border border-border bg-white p-7 transition-shadow hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-accent">
                  Alternative Layout
                </p>
                <h3 className="mt-3 text-2xl text-dark">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  <strong className="font-medium text-dark">Choose instead if:</strong>{" "}
                  {item.cue}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-accent transition-all group-hover:gap-3">
                View Layout <ArrowRight size={15} />
              </span>
            </Link>
          ))}

          {interior && (
            <Link
              href={interior.href}
              className="group flex flex-col justify-between border border-border bg-white p-7 transition-shadow hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-accent">
                  Matching Interior
                </p>
                <h3 className="mt-3 text-2xl text-dark">{interior.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{interior.cue}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-accent transition-all group-hover:gap-3">
                Explore Collection <ArrowRight size={15} />
              </span>
            </Link>
          )}

          <Link
            href={pillar.href}
            className="group flex flex-col justify-between border border-dark bg-dark p-7 text-white transition-shadow hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-accent">
                Complete Guide
              </p>
              <h3 className="mt-3 text-2xl text-white">{pillar.label}</h3>
              <p className="mt-3 text-sm leading-7 text-white/80">{pillar.cue}</p>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-accent transition-all group-hover:gap-3">
              Compare All <ArrowRight size={15} />
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
