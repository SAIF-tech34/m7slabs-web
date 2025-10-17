import type { Service } from "@/data/services";
import { services } from "@/data/services";

export type ServiceClusterIcon = "layers" | "cog" | "brain-circuit";

export type ServiceCluster = {
  id: string;
  label: string;
  summary: string;
  highlights: string[];
  icon: ServiceClusterIcon;
  serviceIds: string[];
};

export const serviceClusters: ServiceCluster[] = [
  {
    id: "product-engineering",
    label: "Product Engineering",
    summary:
      "Ship customer-ready digital products across web, mobile, and desktop with cohesive design systems and continuous delivery.",
    highlights: [
      "Full-stack squads for greenfield and modernization",
      "Design systems, accessibility, and performance baked in",
      "Release pipelines tuned for rapid iteration",
    ],
    icon: "layers",
    serviceIds: [
      "custom-software",
      "desktop-applications",
      "ecommerce",
      "mobile-development",
      "web-development",
    ],
  },
  {
    id: "digital-operations",
    label: "Digital Operations",
    summary:
      "Keep mission-critical platforms secure, compliant, and resilient with proactive operations and managed infrastructure.",
    highlights: [
      "Cloud native automation and observability",
      "Hardened environments with compliance guardrails",
      "Dedicated support, SLAs, and incident response",
    ],
    icon: "cog",
    serviceIds: [
      "devops",
      "maintenance-support",
      "server-administration",
      "system-administration",
      "web-hosting",
    ],
  },
  {
    id: "intelligent-automation",
    label: "Intelligent Automation",
    summary:
      "Unlock smarter operations with production-ready AI, clean data pipelines, and connected device ecosystems.",
    highlights: [
      "Data engineering foundations for analytics",
      "Applied AI and machine learning solutions",
      "IoT integration from edge firmware to cloud",
    ],
    icon: "brain-circuit",
    serviceIds: ["ai-ml", "data-indexing", "iot"],
  },
];

export const servicesById: Record<string, Service> = Object.fromEntries(
  services.map((service) => [service.id, service])
) as Record<string, Service>;
