import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { serviceClusters, servicesById } from "@/data/service-clusters";
import {
  BrainCircuit,
  Cog,
  Layers,
  LucideIcon,
} from "lucide-react";

const iconMap: Record<(typeof serviceClusters)[number]["icon"], LucideIcon> = {
  layers: Layers,
  cog: Cog,
  "brain-circuit": BrainCircuit,
};

export default function ServicesPage() {
  return (
    <div className="bg-[var(--color-background)]">
      <Container className="py-24">
        <SectionHeading
          eyebrow="Our Services"
          title="Technology leadership across the full software lifecycle"
          description="Explore how our squads design, build, and run digital platforms—from product innovation to intelligent automation and managed operations."
          align="center"
        />
        <div className="mt-20 space-y-20">
          {serviceClusters.map((cluster) => {
            const Icon = iconMap[cluster.icon];
            const includedServices = cluster.serviceIds
              .map((id) => servicesById[id])
              .filter(Boolean);

            return (
              <section
                key={cluster.id}
                className="rounded-[36px] border border-[var(--color-border)] bg-[var(--color-surface)] p-10 shadow-xl shadow-[rgba(77,180,254,0.12)]"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-start gap-5">
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--surface-accent)] text-[var(--color-primary-dark)] shadow-inner shadow-[color-mix(in_srgb,var(--color-background)_40%,transparent)]">
                      <Icon className="h-8 w-8" aria-hidden />
                    </span>
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-accent-dark)]">
                        {cluster.label.split(" ")[0]}
                      </p>
                      <h2 className="text-2xl font-semibold text-[var(--color-text-primary)]">
                        {cluster.label}
                      </h2>
                      <p className="max-w-2xl text-sm text-[var(--color-text-secondary)]">
                        {cluster.summary}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs font-semibold text-[var(--color-primary-dark)]">
                    {includedServices.map((service) => (
                      <span
                        key={service.id}
                        className="rounded-full bg-[var(--surface-accent)] px-3 py-2"
                      >
                        {service.name}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-accent-dark)]">
                      How we create value
                    </p>
                    <ul className="mt-4 space-y-3 text-sm text-[var(--color-text-secondary)]">
                      {cluster.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3"
                        >
                          <span className="mt-2 h-2 w-2 rounded-full bg-[var(--color-primary)]" aria-hidden />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-6">
                    {includedServices.map((service) => (
                      <article
                        key={service.id}
                        className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm shadow-[rgba(77,180,254,0.12)]"
                      >
                        <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                          {service.name}
                        </h3>
                        <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
                          {service.summary}
                        </p>
                        <ul className="mt-4 space-y-2 text-sm text-[var(--color-text-secondary)]">
                          {service.deliverables.map((deliverable) => (
                            <li key={deliverable} className="flex gap-2">
                              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" aria-hidden />
                              <span>{deliverable}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
        <div className="mt-20 flex flex-col items-center gap-4 text-center">
          <p className="text-sm text-[var(--color-text-secondary)]">
            Have a project in mind? Let’s scope the roadmap together and stand up a dedicated squad.
          </p>
          <ButtonLink href="/#contact">Start a project</ButtonLink>
        </div>
      </Container>
    </div>
  );
}
