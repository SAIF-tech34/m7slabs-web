import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";

const footerLinks = [
  {
    title: "Services",
    items: [
      { label: "Custom Software", href: "#services" },
      { label: "DevOps & Cloud", href: "#process" },
      { label: "AI & Data", href: "#tech" },
      { label: "IoT & Hosting", href: "#about" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "#about" },
      { label: "Process", href: "#process" },
      { label: "Technologies", href: "#tech" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "GitHub", href: "https://github.com" },
  { label: "X", href: "https://x.com" },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--surface-muted)] text-[var(--color-text-primary)]">
      <Container className="flex flex-col gap-12 py-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--surface-card)]/10 backdrop-blur">
                <Image src="/Logo.svg" alt="M7S Labs" width={36} height={26} />
              </span>
              <span className="text-xl font-semibold">M7S Labs</span>
            </Link>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Integrated IT partner delivering secure, scalable software and operations solutions across cloud, AI, and enterprise platforms.
            </p>
            <div className="text-sm">
              <p className="font-semibold text-[var(--color-text-primary)]">Let’s build together</p>
              <a
                href="mailto:hello@m7slabs.com"
                className="mt-1 block text-[var(--color-primary)] hover:text-[var(--color-text-contrast)]"
              >
                hello@m7slabs.com
              </a>
            </div>
          </div>
          <div className="grid flex-1 gap-8 sm:grid-cols-2">
            {footerLinks.map((column) => (
              <div key={column.title}>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
                  {column.title}
                </p>
                <ul className="mt-4 space-y-3 text-sm text-[var(--color-text-secondary)]">
                  {column.items.map((item) => (
                    <li key={item.label}>
                      <Link href={item.href} className="hover:text-[var(--color-text-contrast)]">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
                Stay connected
              </p>
              <ul className="mt-4 space-y-3 text-sm text-[var(--color-text-secondary)]">
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="hover:text-[var(--color-text-contrast)]" target="_blank" rel="noreferrer">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-[color-mix(in_srgb,var(--color-border)_70%,transparent)] pt-6 text-xs text-[var(--color-text-secondary)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} M7S Labs. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="#" className="hover:text-[var(--color-text-contrast)]">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-[var(--color-text-contrast)]">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-[var(--color-text-contrast)]">
              Security & Compliance
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
