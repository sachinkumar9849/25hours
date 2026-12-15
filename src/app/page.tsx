import { ClientsSection } from "@/components/home/clients/clients-section";
import { CtaSection } from "@/components/home/cta/cta-section";
import { HeroBanner } from "@/components/home/hero/hero-banner";
import { ResultsSection } from "@/components/home/results/results-section";
import { WorkReel } from "@/components/home/reel/work-reel";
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
      <WorkReel />
      <ClientsSection />
      <ResultsSection />
      <CtaSection />
    </>
  );
}
