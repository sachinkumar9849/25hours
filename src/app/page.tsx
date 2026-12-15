import { AboutSection } from "@/components/home/about/about-section";
import { HeroBanner } from "@/components/home/hero/hero-banner";
import { ServicesSection } from "@/components/home/services/services-section";
import { StatementSection } from "@/components/home/statement/statement-section";
import { PageBackdrop } from "@/components/site/page-backdrop";

export default function HomePage() {
  return (
    <>
      <PageBackdrop />
      <HeroBanner />
      <StatementSection />
      <ServicesSection />
      <AboutSection />
    </>
  );
}
