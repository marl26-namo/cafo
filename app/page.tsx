import AboutSection from "./components/home/about-section";
import CallToActionSection from "./components/home/call-to-action-section";
import CatchmentAreasSection from "./components/home/catchment-areas-section";
import HeroSection from "./components/home/hero-section";
import MissionSection from "./components/home/mission-section";
import ObjectivesSection from "./components/home/objectives-section";
import ProgramHighlightsSection from "./components/home/program-highlights-section";
import SiteFooter from "./components/home/site-footer";
import SiteHeader from "./components/site-header";
import NewsSection from "./components/home/news-section";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <MissionSection />
        <ProgramHighlightsSection />
        <ObjectivesSection />
        <CatchmentAreasSection />
        <NewsSection />
        <CallToActionSection />
      </main>
      <SiteFooter />
    </>
  );
}
