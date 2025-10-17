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
    <div className="bg-[#F5F9FD]">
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
                className="rounded-[36px] border border-[#D0E4F4] bg-white p-10 shadow-xl shadow-[#4DB4FE]/10"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-start gap-5">
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E2F2FF] text-[#1C95DE] shadow-inner shadow-white/50">
                      <Icon className="h-8 w-8" aria-hidden />
                    </span>
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#2580B6]">
                        {cluster.label.split(" ")[0]}
                      </p>
                      <h2 className="text-2xl font-semibold text-[#0D2E41]">
                        {cluster.label}
                      </h2>
                      <p className="max-w-2xl text-sm text-[#1E5579]">
                        {cluster.summary}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs font-semibold text-[#1C95DE]">
                    {includedServices.map((service) => (
                      <span
                        key={service.id}
                        className="rounded-full bg-[#E2F2FF] px-3 py-2"
                      >
                        {service.name}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#2580B6]">
                      How we create value
                    </p>
                    <ul className="mt-4 space-y-3 text-sm text-[#1E5579]">
                      {cluster.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 rounded-xl border border-[#D0E4F4] bg-[#F8FAFC] px-4 py-3"
                        >
                          <span className="mt-2 h-2 w-2 rounded-full bg-[#4DB4FE]" aria-hidden />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-6">
                    {includedServices.map((service) => (
                      <article
                        key={service.id}
                        className="rounded-2xl border border-[#D0E4F4] bg-white p-6 shadow-sm shadow-[#4DB4FE]/10"
                      >
                        <h3 className="text-lg font-semibold text-[#0D2E41]">
                          {service.name}
                        </h3>
                        <p className="mt-3 text-sm text-[#1E5579]">
                          {service.summary}
                        </p>
                        <ul className="mt-4 space-y-2 text-sm text-[#1E5579]">
                          {service.deliverables.map((deliverable) => (
                            <li key={deliverable} className="flex gap-2">
                              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#4DB4FE]" aria-hidden />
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
          <p className="text-sm text-[#1E5579]">
            Have a project in mind? Let’s scope the roadmap together and stand up a dedicated squad.
          </p>
          <ButtonLink href="/#contact">Start a project</ButtonLink>
        </div>
      </Container>
    </div>
  );
}
