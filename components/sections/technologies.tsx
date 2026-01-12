"use client";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { technologyStack } from "@/data/technologies";
import { useStaggerChildrenOnScroll } from "@/lib/gsap";
import {
  Brain,
  Cloud,
  LucideIcon,
  Monitor,
  Server,
  Smartphone,
  Workflow,
} from "lucide-react";

const iconMap: Record<(typeof technologyStack)[number]["icon"], LucideIcon> = {
  monitor: Monitor,
  smartphone: Smartphone,
  server: Server,
  cloud: Cloud,
  brain: Brain,
  workflow: Workflow,
};

export function TechnologiesSection() {
  const gridRef = useStaggerChildrenOnScroll({ once: true });
  return (
    <section className="bg-[var(--color-background)]" id="tech">
      <Container className="py-24">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Proven tools for resilient software"
          description="We match the right technologies to your context—prioritizing maintainability, performance, and team familiarity."
          align="center"
        />
        <div ref={gridRef as any} className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {technologyStack.map((group) => {
            const Icon = iconMap[group.icon];
            return (
              <div
                key={group.category}
                className="group flex h-full flex-col gap-5 rounded-3xl border border-[var(--color-border)]/80 bg-[linear-gradient(135deg,var(--color-surface),var(--surface-soft))] p-8 shadow-sm shadow-[rgba(77,180,254,0.12)] transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[rgba(77,180,254,0.2)]"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-accent)] text-[var(--color-primary-dark)] shadow-inner shadow-[color-mix(in_srgb,var(--color-background)_40%,transparent)]">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary-dark)]">
                  {group.category}
                </h3>
                <ul className="space-y-3 text-sm text-[var(--color-text-secondary)]">
                  {group.tools.map((tool) => (
                    <li key={tool} className="flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-[var(--color-primary)]" aria-hidden />
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
