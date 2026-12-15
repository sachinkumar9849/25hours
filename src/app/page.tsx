import { HeroBanner } from "@/components/home/hero/hero-banner";
import { StatementSection } from "@/components/home/statement/statement-section";
import { PageBackdrop } from "@/components/site/page-backdrop";

export default function HomePage() {
  return (
    <>
      <PageBackdrop />
      <HeroBanner />
      <StatementSection />
    </>
  );
}
