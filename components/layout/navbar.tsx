"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Container } from "@/components/ui/container";

const navigation = [
  { href: "/services", label: "Services" },
  { href: "/#process", label: "Process" },
  { href: "/#tech", label: "Technologies" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-[#F8FAFC]/95 shadow-sm backdrop-blur">
      <Container className="flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/Logo.svg" alt="M7S Labs" width={48} height={35} priority />
          <span className="text-lg font-semibold text-[#0D2E41]">M7S Labs</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-[#1E5579] md:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-[#0D2E41]">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <ButtonLink href="/#contact" className="hidden md:inline-flex">
            Start a Project
          </ButtonLink>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D0E4F4] bg-white text-[#0D2E41] shadow-sm md:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation"
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 top-1/2 h-0.5 w-full bg-current transition-transform duration-200 ${open ? "translate-y-0 rotate-45" : "-translate-y-1.5"}`}
              />
              <span
                className={`absolute left-0 top-1/2 h-0.5 w-full bg-current transition-opacity duration-200 ${open ? "opacity-0" : "opacity-100"}`}
              />
              <span
                className={`absolute left-0 top-1/2 h-0.5 w-full bg-current transition-transform duration-200 ${open ? "translate-y-0 -rotate-45" : "translate-y-1.5"}`}
              />
            </span>
          </button>
        </div>
      </Container>
      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-[#E2E8F0] bg-white/95 shadow-lg backdrop-blur md:hidden"
        >
          <Container className="flex flex-col gap-4 py-6">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-[#0D2E41]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink href="/#contact" onClick={() => setOpen(false)}>
              Start a Project
            </ButtonLink>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
