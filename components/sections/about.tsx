"use client";
import { SectionHeading } from "@/components/ui/section-heading";
import { Container } from "@/components/ui/container";
import { useStaggerChildrenOnScroll } from "@/lib/gsap";

const differentiators = [
  {
    title: "Cross-functional squads",
    description:
      "Product strategists, designers, engineers, and SREs sit together to maintain momentum from discovery to production.",
  },
  {
    title: "Operational rigor",
    description:
      "Observability, incident response, and compliance-ready security embedded from day one—no surprises at launch.",
  },
  {
    title: "Outcome-driven",
    description:
      "Every engagement ties back to measurable success criteria so stakeholders stay aligned and confident.",
  },
];

export function AboutSection() {
  const listRef = useStaggerChildrenOnScroll({ once: true });
  return (
    <section className="relative bg-[var(--color-background)]" id="about">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[color:var(--color-surface)] via-transparent" />
      <Container className="relative gap-16 py-24 lg:grid lg:grid-cols-[1.2fr_1fr] lg:items-start">
        <SectionHeading
          eyebrow="Why M7S Labs"
          title="A partner that ships and supports mission-critical software"
          description="We are an IT company built for teams that need velocity without compromising on stability. Our engineers bring experience from regulated industries, SaaS platforms, and enterprise modernization programs."
        />
        <div ref={listRef as any} className="mt-12 space-y-8 lg:mt-0">
          {differentiators.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-[var(--color-border)]/80 bg-[var(--color-surface)]/90 p-6 shadow-lg shadow-[rgba(77,180,254,0.12)] backdrop-blur transition-shadow duration-300 hover:shadow-2xl hover:shadow-[rgba(77,180,254,0.2)]"
            >
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">{item.title}</h3>
              <p className="mt-3 text-sm text-[var(--color-text-secondary)]">{item.description}</p>
            </div>
          ))}
          <div className="rounded-3xl border border-dashed border-[var(--color-primary-dark)] bg-[var(--color-surface)]/90 p-6 text-sm text-[var(--color-text-secondary)] shadow-lg shadow-[rgba(28,149,222,0.12)]">
            <strong className="font-semibold text-[var(--color-text-primary)]">Service catalog:</strong>
            <p className="mt-3">
              Custom software dev, desktop apps, DevOps, e-commerce, mobile and web development, maintenance, server & system administration, hosting, AI/ML, data indexing & management, IoT, and ongoing support.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
