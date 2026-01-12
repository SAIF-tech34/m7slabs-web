"use client";
import Link from "next/link";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { useHeroTimeline } from "@/lib/gsap";

export function Hero() {
  const rootRef = useHeroTimeline();
  return (
    <section
      className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-background),var(--surface-muted))]"
      id="hero"
      ref={rootRef as any}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-24 h-64 w-64 rounded-full bg-[#4DB4FE]/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#1C95DE]/20 blur-3xl" />
      </div>
      <Container className="relative flex flex-col items-center gap-10 pb-24 pt-28 text-center lg:flex-row lg:text-left">
        <div className="flex-1">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-surface)]/80 px-4 py-2 text-sm font-medium text-[var(--color-primary-dark)] shadow-sm shadow-[#4DB4FE]/20">
            Enterprise-grade engineering, delivered fast
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight text-[var(--color-text-primary)] sm:text-5xl lg:text-6xl">
            Build software that advances your mission and scales with demand.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-[var(--color-text-secondary)]">
            M7S Labs partners with IT leaders to design, build, and operate products across web, mobile, desktop, and the cloud. We ship reliable systems that keep teams shipping and customers delighted.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
            <ButtonLink data-hero-cta href="#contact">Book a discovery call</ButtonLink>
            <Link
              href="/services"
              className="text-sm font-semibold text-[var(--color-primary-dark)] hover:text-[var(--color-text-primary)]"
            >
              Explore our services →
            </Link>
          </div>
          <dl className="mt-12 grid max-w-3xl grid-cols-2 gap-6 text-left text-sm text-[var(--color-text-secondary)] sm:grid-cols-4">
            <div>
              <dt className="text-3xl font-bold text-[var(--color-text-primary)]">12+</dt>
              <dd className="mt-1">Integrated service lines</dd>
            </div>
            <div>
              <dt className="text-3xl font-bold text-[var(--color-text-primary)]">50%</dt>
              <dd className="mt-1">Faster release cadence with our DevOps playbooks</dd>
            </div>
            <div>
              <dt className="text-3xl font-bold text-[var(--color-text-primary)]">99.9%</dt>
              <dd className="mt-1">Availability targets for managed platforms</dd>
            </div>
            <div>
              <dt className="text-3xl font-bold text-[var(--color-text-primary)]">24/7</dt>
              <dd className="mt-1">Support coverage across critical systems</dd>
            </div>
          </dl>
        </div>
        <div className="hidden w-full max-w-md flex-1 rounded-3xl border border-[var(--color-border)]/80 bg-[var(--color-surface)]/90 p-8 shadow-xl shadow-[#4DB4FE]/15 backdrop-blur lg:block">
          <div className="flex items-center gap-3">
            <Image src="/Logo.svg" alt="M7S Labs" width={48} height={35} />
            <span className="text-lg font-semibold text-[var(--color-text-primary)]">Project snapshot</span>
          </div>
          <p className="mt-6 text-sm text-[var(--color-text-secondary)]">
            Unified operations suite consolidating observability, deployment, and support workflows for a global SaaS platform.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-[var(--color-text-primary)]">
            <li className="flex items-center justify-between rounded-lg bg-[var(--surface-accent)] px-4 py-3 shadow-sm">
              <span>Cloud cost savings</span>
              <span className="font-semibold">28%</span>
            </li>
            <li className="flex items-center justify-between rounded-lg bg-[var(--surface-accent)] px-4 py-3 shadow-sm">
              <span>Deployment frequency</span>
              <span className="font-semibold">3× weekly</span>
            </li>
            <li className="flex items-center justify-between rounded-lg bg-[var(--surface-accent)] px-4 py-3 shadow-sm">
              <span>Customer satisfaction</span>
              <span className="font-semibold">+18 NPS</span>
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
