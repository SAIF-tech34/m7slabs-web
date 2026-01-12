import { deliveryProcess } from "@/data/process";
import { SectionHeading } from "@/components/ui/section-heading";
import { Container } from "@/components/ui/container";

export function ProcessSection() {
  return (
    <section className="relative bg-[var(--surface-soft)]" id="process">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-10 top-12 h-48 w-48 rounded-full bg-[#4DB4FE]/10 blur-3xl" />
        <div className="absolute right-16 bottom-0 h-64 w-64 rounded-full bg-[#1C95DE]/10 blur-3xl" />
      </div>
      <Container className="relative py-24">
        <SectionHeading
          eyebrow="Delivery Blueprint"
          title="A predictable path from idea to production"
          description="Collaborative workshops, iterative delivery, and proactive operations keep momentum high and surprises low."
          align="center"
        />
        <ol className="relative mt-16 grid gap-10 lg:grid-cols-2">
          <span className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[color-mix(in_srgb,var(--color-primary-dark)_30%,transparent)] to-transparent lg:block" />
          {deliveryProcess.map((phase, index) => (
            <li
              key={phase.id}
              className="relative flex flex-col rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 p-8 shadow-xl shadow-[rgba(28,149,222,0.12)] backdrop-blur"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface-accent)] text-base font-semibold text-[var(--color-primary-dark)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-accent-dark)]">
                    Phase
                  </p>
                  <h3 className="text-xl font-semibold text-[var(--color-text-primary)]">
                    {phase.title}
                  </h3>
                </div>
              </div>
              <p className="mt-6 text-sm text-[var(--color-text-secondary)]">{phase.description}</p>
              <p className="mt-6 inline-flex items-center self-start rounded-full bg-[var(--surface-accent)] px-4 py-2 text-xs font-semibold text-[var(--color-primary-dark)]">
                Typical timeline: {phase.duration}
              </p>
              <span className="pointer-events-none absolute -top-10 hidden h-10 w-px bg-[color-mix(in_srgb,var(--color-primary-dark)_30%,transparent)] lg:block" style={{ left: "calc(50% - 0.5px)" }} />
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
