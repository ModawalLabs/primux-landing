import { HeroSection } from "@/components/blocks/galaxy-interactive-hero-section";
import { TimelineSection } from "@/components/blocks/timeline-section";
import { WorkspaceSection } from "@/components/blocks/workspace-section";
import { ScreensSection } from "@/components/blocks/screens-section";
import { CapabilitiesSection } from "@/components/blocks/capabilities-section";
import { LifecycleSection } from "@/components/blocks/lifecycle-section";
import { MeetBenSection } from "@/components/blocks/meet-ben-section";
import { SecuritySection } from "@/components/blocks/security-section";
import { CtaSection } from "@/components/blocks/cta-section";
import { Footer } from "@/components/blocks/footer";

export default function Home() {
  return (
    <main className="bg-black w-screen">
      <HeroSection />
      <TimelineSection />
      <WorkspaceSection />
      <ScreensSection />
      <CapabilitiesSection />
      <LifecycleSection />
      {/* <MeetBenSection /> */}
      <SecuritySection />
      <CtaSection />
      <Footer />
    </main>
  );
}
