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
    <section className="bg-white" id="services">
      <Container className="py-24">
        <SectionHeading
          eyebrow="Service Lines"
          title="We build. We deploy. We scale. We sustain."
          description="Four integrated pillars keep your initiatives moving—from the experiences your customers depend on to the infrastructure and strategy that power them."
          align="center"
        />

       <div ref={gridRef as any} className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
  {servicePillars.map((pillar) => {
    const Icon = pillar.icon;

    return (
      <Card
        key={pillar.id}
        data-animate
        className="flex h-full flex-col justify-between rounded-3xl border border-[#D0E4F4] bg-gradient-to-br from-white via-white to-[#F4F7FF] p-8 text-left shadow-lg shadow-[#4DB4FE]/10 transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#4DB4FE]/20"
      >
        {/* Icon Section */}
        <div className="flex items-center mb-6">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#E2F2FF] text-[#1C95DE] shadow-inner shadow-white/50">
            <Icon className="h-6 w-6" aria-hidden />
          </div>
        </div>

        {/* Text Section */}
        <div>
          <h3 className="text-lg font-semibold text-[#0D2E41] leading-snug">
            {pillar.title}
          </h3>
          <p className="mt-2 text-sm font-medium text-[#2580B6] leading-relaxed">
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

 {/* <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {servicePillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <article
                key={pillar.id}
                className="flex h-full flex-col rounded-3xl border border-[#D0E4F4] bg-gradient-to-br from-white via-white to-[#F4F7FF] p-10 text-left shadow-lg shadow-[#4DB4FE]/10 transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#4DB4FE]/20"
              >
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E2F2FF] text-[#1C95DE] shadow-inner shadow-white/50">
                  <Icon className="h-8 w-8" aria-hidden />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-[#0D2E41]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm font-medium text-[#2580B6]">
                  {pillar.tagline}
                </p>
                <ul className="mt-6 flex flex-1 flex-col gap-3 text-sm text-[#1E5579]">
                  {pillar.services.map((service) => (
                    <li
                      key={service}
                      className="flex items-start gap-3 rounded-2xl bg-white/80 px-4 py-3 shadow-sm shadow-[#4DB4FE]/10"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#4DB4FE]" aria-hidden />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div> */}