import { Hero } from "@/components/sections/hero";
import { ServicesSection } from "@/components/sections/services";
import { ProcessSection } from "@/components/sections/process";
import { TechnologiesSection } from "@/components/sections/technologies";
import { AboutSection } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <ProcessSection />
      <TechnologiesSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
