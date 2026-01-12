"use client";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { useStaggerChildrenOnScroll } from "@/lib/gsap";
import {
  Box,
  CloudCog,
  Compass,
  LineChart,
  LucideIcon,
} from "lucide-react";

type ServicePillar = {
  id: string;
  title: string;
  tagline: string;
  icon: LucideIcon;
  services: string[];
};

const servicePillars: ServicePillar[] = [
  {
    id: "software-engineering",
    title: "Software Engineering & Product Development",
    tagline: "For all the code that actually touches users.",
    icon: Box,
    services: [
      "Custom Software Development",
      "Desktop Application Development",
      "Mobile App Development",
      "Web Development",
      "E-Commerce Solutions",
      "AI & Machine Learning",
      "IoT Development",
    ],
  },
  {
    id: "cloud-infrastructure",
    title: "Cloud & Infrastructure Services",
    tagline: "Where the magic lives after deployment.",
    icon: CloudCog,
    services: [
      "DevOps & CI/CD Services",
      "Server Administration",
      "System Administration",
      "Web Hosting",
      "Maintenance & Support",
    ],
  },
  {
    id: "data-intelligence",
    title: "Data & Intelligence Solutions",
    tagline: "For wrangling chaos into insight.",
    icon: LineChart,
    services: [
      "Data Indexing",
      "Data Entry & Management",
      "Data Analytics",
    ],
  },
  {
    id: "consulting-operations",
    title: "Consulting & Technical Operations",
    tagline: "For businesses that want strategy, not just code.",
    icon: Compass,
    services: [
      "IT Consulting",
      "Infrastructure Planning",
      "Ongoing Technical Support",
    ],
  },
];

export function ServicesSection() {
  const gridRef = useStaggerChildrenOnScroll({ once: true });
  return (
    <section className="bg-[var(--color-background)]" id="services">
      <Container className="py-24">
        <SectionHeading
          eyebrow="Service Lines"
          title="We build. We deploy. We scale. We sustain."
          description="Four integrated pillars keep your initiatives moving—from the experiences your customers depend on to the infrastructure and strategy that power them."
          align="center"
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {servicePillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <Card
                key={pillar.id}
                className="flex h-full flex-col justify-between p-8 text-left"
              >
                <div className="mb-6 flex items-center">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface-accent)] text-[var(--color-primary-dark)] shadow-inner shadow-[color-mix(in_srgb,var(--color-background)_40%,transparent)]">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold leading-snug text-[var(--color-text-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--color-accent-dark)]">
                    {pillar.tagline}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <ButtonLink href="/services">View all services</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
