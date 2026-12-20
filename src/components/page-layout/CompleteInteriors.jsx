import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

export default function CompleteInteriors({
  tag = "Coordinated Interiors",
  title = "Complete Your",
  italicWord = "Home Interiors",
  description = "Plan matching boards, laminates, veneers, and hardware across rooms from one Ghaziabad showroom serving Delhi NCR.",
  links = [],
}) {
  return (
    <section
      className="bg-cream py-24 lg:py-28 border-t border-border"
      aria-labelledby="complete-interiors-title"
    >
      <Container>
        <SectionHeading
          id="complete-interiors-title"
          tag={tag}
          title={title}
          italicWord={italicWord}
        />

        {description && (
          <p className="mx-auto mt-6 max-w-3xl text-center leading-8 text-muted">
            {description}
          </p>
        )}

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between border border-border bg-white p-7 transition-shadow hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-accent">
                  {item.label || "Explore Next"}
                </p>
                <h3 className="mt-3 text-2xl text-dark">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.cue}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-accent transition-all group-hover:gap-3">
                View Page <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
