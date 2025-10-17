import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Container } from "@/components/ui/container";

export function ContactSection() {
  return (
    <section className="bg-white" id="contact">
      <Container className="py-24">
  <div className="grid gap-12 rounded-[32px] border border-[#D0E4F4] bg-[#F8FAFC] px-6 py-16 shadow-2xl shadow-[#4DB4FE]/15 backdrop-blur sm:px-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-8 self-center">
            <SectionHeading
              eyebrow="Work With Us"
              title="Ready to build?"
              description="Tell us about your goals and we will schedule a discovery session within two business days."
            />
            <div className="space-y-4 text-sm text-[#1E5579]">
              <div>
                <p className="text-[#0D2E41] font-semibold">Priority support</p>
                <p>Dedicated engagement manager and 24/7 on-call engineers for critical launches.</p>
              </div>
              <div>
                <p className="text-[#0D2E41] font-semibold">Global availability</p>
                <p>Teams in North America, Europe, and APAC for round-the-clock collaboration.</p>
              </div>
              <div className="space-y-2">
                <p className="text-[#0D2E41] font-semibold">Contact</p>
                <a href="mailto:hello@m7slabs.com" className="block text-[#1C95DE] hover:text-[#0D2E41]">
                  hello@m7slabs.com
                </a>
                <a href="tel:+1234567890" className="block text-[#1C95DE] hover:text-[#0D2E41]">
                  +1 (234) 567-890
                </a>
              </div>
            </div>
          </div>
          <form className="grid gap-6 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm text-[#0D2E41]">
              Name
              <input
                type="text"
                name="name"
                placeholder="Ada Lovelace"
                className="rounded-lg border border-[#C2D9EC] bg-white px-4 py-3 text-sm text-[#0D2E41] focus:border-[#1C95DE] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-[#0D2E41]">
              Company
              <input
                type="text"
                name="company"
                placeholder="Acme Corp"
                className="rounded-lg border border-[#C2D9EC] bg-white px-4 py-3 text-sm text-[#0D2E41] focus:border-[#1C95DE] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-[#0D2E41]">
              Email
              <input
                type="email"
                name="email"
                placeholder="you@company.com"
                className="rounded-lg border border-[#C2D9EC] bg-white px-4 py-3 text-sm text-[#0D2E41] focus:border-[#1C95DE] focus:outline-none"
                required
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-[#0D2E41]">
              Project Timeline
              <select
                name="timeline"
                className="rounded-lg border border-[#C2D9EC] bg-white px-4 py-3 text-sm text-[#0D2E41] focus:border-[#1C95DE] focus:outline-none"
              >
                <option value="">Select</option>
                <option value="0-3">0-3 months</option>
                <option value="3-6">3-6 months</option>
                <option value="6+">6+ months</option>
              </select>
            </label>
            <label className="sm:col-span-2 flex flex-col gap-2 text-sm text-[#0D2E41]">
              Project Goals
              <textarea
                name="goals"
                rows={4}
                placeholder="Share objectives, current challenges, and success criteria."
                className="rounded-lg border border-[#C2D9EC] bg-white px-4 py-3 text-sm text-[#0D2E41] focus:border-[#1C95DE] focus:outline-none"
              />
            </label>
            <div className="sm:col-span-2 flex flex-col gap-4 text-sm text-[#1E5579]">
              <label className="flex items-center gap-3">
                <input type="checkbox" className="h-4 w-4 rounded border-[#1C95DE] text-[#4DB4FE]" />
                Keep me updated on M7S Labs insights and events.
              </label>
              <Button type="submit" className="sm:w-max">
                Submit inquiry
              </Button>
              <p className="text-xs text-[#8CAECB]">
                By submitting this form you agree to our privacy policy and consent to being contacted about your request.
              </p>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}
