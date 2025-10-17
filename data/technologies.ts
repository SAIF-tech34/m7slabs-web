export type TechCategoryIcon =
  | "monitor"
  | "smartphone"
  | "server"
  | "cloud"
  | "brain"
  | "workflow";

export type TechCategory = {
  category: string;
  icon: TechCategoryIcon;
  tools: string[];
};

export const technologyStack: TechCategory[] = [
  {
    category: "Web Experience Frameworks",
    icon: "monitor",
    tools: ["Next.js", "React", "Remix", "Astro"],
  },
  {
    category: "Mobile & Desktop",
    icon: "smartphone",
    tools: ["Flutter", "React Native", "Electron", "Tauri"],
  },
  {
    category: "Back-end & APIs",
    icon: "server",
    tools: [".NET", "Node.js", "Rust", "Go"],
  },
  {
    category: "Cloud Native Platform",
    icon: "cloud",
    tools: ["AWS", "Azure", "GCP", "Kubernetes"],
  },
  {
    category: "Data & AI",
    icon: "brain",
    tools: ["LangChain", "TensorFlow", "Snowflake", "Elastic"],
  },
  {
    category: "Automation & QA",
    icon: "workflow",
    tools: ["Terraform", "GitHub Actions", "Playwright", "Cypress"],
  },
];
