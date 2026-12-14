import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { ServicesOverview } from "@/components/sections/services-overview";
import { WhyChoose } from "@/components/sections/why-choose";
import { ProjectsShowcase } from "@/components/sections/projects-showcase";
import { SplitSolutions } from "@/components/sections/split-solutions";
import { Process } from "@/components/sections/process";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { ServiceAreaSection } from "@/components/sections/service-area-section";
import { EstimateSection } from "@/components/sections/estimate-section";
import { FinalCta } from "@/components/sections/final-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesOverview />
      <SplitSolutions />
      <WhyChoose />
      <ProjectsShowcase />
      <Process tone="sand" />
      <ReviewsSection />
      <ServiceAreaSection />
      <EstimateSection />
      <FinalCta />
    </>
  );
}
