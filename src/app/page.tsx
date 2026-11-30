import type { FeatureCollection } from "geojson";
import ChatBot from "@/components/chatBot";
import FaqSection from "@/components/faqSection";
import MpMap from "@/components/mpMap";
import SiteFooter from "@/components/siteFooter";
import SiteHeader from "@/components/siteHeader";
import VisitorCaptureDialog from "@/components/visitorCaptureDialog";
import districtTeams from "@/data/districtTeams.json";
import mpDistricts from "@/data/mp-districts.json";
import type { District } from "@/types/district";

const HomePage = () => (
  <>
    <SiteHeader />
    <main>
      <FaqSection />
      <MpMap
        districts={districtTeams as District[]}
        geo={mpDistricts as FeatureCollection}
      />
    </main>
    <SiteFooter />
    <ChatBot />
    <VisitorCaptureDialog />
  </>
);

export default HomePage;
