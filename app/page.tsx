import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MacbookScrollSection from "@/components/MacbookScrollSection";
import CapabilitiesGrid from "@/components/CapabilitiesGrid";
import FeatureRow, {
  ProgressBarsVisual,
  AgentFlowVisual,
  AuditLogVisual,
  IntegrationVisual,
} from "@/components/FeatureRow";
import UseCaseCards from "@/components/UseCaseCards";
import ProcessTiers from "@/components/ProcessTiers";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";
import ScrollAnimator from "@/components/ScrollAnimator";
import { TracingBeam } from "@/components/ui/tracing-beam";

export default function Home() {
  return (
    <main className="relative">
      <ScrollAnimator />
      <Navbar />
      <Hero />

      <MacbookScrollSection />

      <CapabilitiesGrid />

      <div className="py-16 md:py-20">
        <div className="max-w-[1180px] mx-auto px-6 md:px-10 text-center scroll-animate">
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-[1.15] tracking-[-0.02em] mb-4">
            The complete AI platform for financial operations
          </h2>
          <p className="text-text-secondary text-base leading-relaxed max-w-[560px] mx-auto">
            Purpose-built intelligence for every stage of your financial
            workflow. Backed by enterprise-grade security and compliance.
          </p>
        </div>
      </div>

      <TracingBeam className="px-6 md:px-10">
        <FeatureRow
          overline="Deep Intelligence"
          title="Purpose-built financial ontology"
          description="Agents understand financial concepts, relationships, and calculations natively — not through prompt engineering. Our intelligence core maps domain-specific knowledge from first principles."
          visual={<ProgressBarsVisual />}
        />

        <FeatureRow
          overline="Orchestration"
          title="Multi-agent workflows that coordinate"
          description="An intelligent router decomposes complex tasks into sub-agent workflows. Each agent reasons about its role, plans its approach, and coordinates with others in real time."
          visual={<AgentFlowVisual />}
          reverse
        />

        <FeatureRow
          overline="Compliance"
          title="Enterprise-grade audit trails"
          description="Every agent action is logged, explainable, and traceable. Built for regulated environments where compliance isn't optional — it's the foundation."
          visual={<AuditLogVisual />}
        />

        <FeatureRow
          overline="Integration"
          title="Zero rip-and-replace"
          description="Connects seamlessly to your existing data sources, systems, and IT stack. No migration required. No workflow disruption. GeniosAI bridges your current tools."
          visual={<IntegrationVisual />}
          reverse
        />
      </TracingBeam>

      <ProcessTiers />
      <UseCaseCards />
      <CTABanner />
      <Footer />
    </main>
  );
}
