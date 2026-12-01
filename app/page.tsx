import AboutSection from "./components/home/about-section";
import CallToActionSection from "./components/home/call-to-action-section";
import CatchmentAreasSection from "./components/home/catchment-areas-section";
import HeroSection from "./components/home/hero-section";
import MissionSection from "./components/home/mission-section";
import ObjectivesSection from "./components/home/objectives-section";
import ProgramHighlightsSection from "./components/home/program-highlights-section";
import SiteFooter from "./components/home/site-footer";
import SiteHeader from "./components/site-header";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#171717]">
      <SiteHeader />
      <HeroSection />
      <ProgramHighlightsSection />
      <AboutSection />
      <MissionSection />
      <ObjectivesSection />
      <CatchmentAreasSection />
      <CallToActionSection />
      <SiteFooter />
    </main>
  );
}
