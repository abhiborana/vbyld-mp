import type { FeatureCollection } from "geojson";
import ChatBot from "@/components/chatBot";
import EventInfo from "@/components/eventInfo";
import Hero from "@/components/hero";
import MpMap from "@/components/mpMap";
import Resources from "@/components/resources";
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
      <Hero />
      <MpMap
        districts={districtTeams as District[]}
        geo={mpDistricts as FeatureCollection}
      />
      <Resources />
      <EventInfo />
    </main>
    <SiteFooter />
    <ChatBot />
    <VisitorCaptureDialog />
  </>
);

export default HomePage;
