export type Service = {
  id: string;
  name: string;
  summary: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    id: "custom-software",
    name: "Custom Software Development",
    summary:
      "Design and build resilient applications tailored to your workflows and business objectives across web, mobile, and desktop.",
    deliverables: [
      "Product discovery & UX prototyping",
      "API and microservice architecture",
      "Modern front-end frameworks",
      "Quality automation & deployment pipelines",
    ],
  },
  {
    id: "desktop-applications",
    name: "Desktop Applications",
    summary:
      "High-performance native and cross-platform desktop solutions with offline-first capabilities and seamless integrations.",
    deliverables: [
      "Windows, macOS, and Linux support",
      "Secure data synchronization",
      "Installer packaging & auto-update",
      "Enterprise authentication integrations",
    ],
  },
  {
    id: "devops",
    name: "DevOps & Cloud Operations",
    summary:
      "Automate infrastructure, optimize CI/CD, and monitor mission-critical systems for reliability and cost control.",
    deliverables: [
      "Infrastructure as code",
      "Observability dashboards",
      "Automated security hardening",
      "24/7 on-call support",
    ],
  },
  {
    id: "ecommerce",
    name: "E-commerce Platforms",
    summary:
      "Scalable storefronts and marketplaces with smooth checkout flows, inventory sync, and multi-channel analytics.",
    deliverables: [
      "Composable commerce architectures",
      "Payment & logistics integrations",
      "Merchandising & personalization tooling",
      "Operational dashboards",
    ],
  },
  {
    id: "mobile-development",
    name: "Mobile Development",
    summary:
      "Native and hybrid mobile applications that give customers a polished experience everywhere they go.",
    deliverables: [
      "iOS and Android native builds",
      "Offline-first data layers",
      "App Store & Play Store launch",
      "Mobile analytics & experimentation",
    ],
  },
  {
    id: "web-development",
    name: "Web Development Services",
    summary:
      "High-performing web applications optimized for accessibility, SEO, and rapid iteration.",
    deliverables: [
      "Design systems & component libraries",
      "Headless CMS & content workflows",
      "Performance optimization",
      "Automated testing suites",
    ],
  },
  {
    id: "maintenance-support",
    name: "Maintenance & Support",
    summary:
      "Keep platforms secure, updated, and running with proactive monitoring and a responsive engineering team.",
    deliverables: [
      "Release management",
      "Security patching & audits",
      "Incident response playbooks",
      "Dedicated support SLAs",
    ],
  },
  {
    id: "server-administration",
    name: "Server & System Administration",
    summary:
      "Hardened infrastructure management across on-prem and cloud environments with compliance-ready operations.",
    deliverables: [
      "OS and kernel hardening",
      "Identity & access management",
      "Backups and disaster recovery",
      "Performance tuning",
    ],
  },
  {
    id: "web-hosting",
    name: "Web Hosting Services",
    summary:
      "Secure, performant hosting tailored to your traffic patterns with clear visibility into usage and spend.",
    deliverables: [
      "Global CDN distribution",
      "Managed SSL and WAF",
      "Real-time traffic analytics",
      "Cost forecasting",
    ],
  },
  {
    id: "ai-ml",
    name: "AI & Machine Learning",
    summary:
      "Production-ready ML pipelines, intelligent automation, and data products that deliver measurable outcomes.",
    deliverables: [
      "Model experimentation & deployment",
      "Generative AI integrations",
      "MLOps tooling",
      "Responsible AI assessments",
    ],
  },
  {
    id: "data-indexing",
    name: "Data Indexing & Management",
    summary:
      "Structure, govern, and surface your data with search-ready pipelines and intuitive operational dashboards.",
    deliverables: [
      "ETL/ELT architecture",
      "Data quality automation",
      "Scalable storage strategies",
      "Self-service analytics",
    ],
  },
  {
    id: "iot",
    name: "IoT Development",
    summary:
      "Secure device ecosystems with firmware, connectivity, and cloud orchestration for real-time operations.",
    deliverables: [
      "Edge device provisioning",
      "Telemetry ingestion",
      "Digital twin dashboards",
      "Predictive maintenance",
    ],
  },
];
