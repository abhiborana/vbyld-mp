import type { FeatureCollection } from "geojson";
import { getDistricts } from "@/actions/roster";
import ChatBot from "@/components/chatBot";
import FaqSection from "@/components/faqSection";
import MpMap from "@/components/mpMap";
import RequestChangeSheet from "@/components/requestChangeSheet";
import SiteFooter from "@/components/siteFooter";
import SiteHeader from "@/components/siteHeader";
import mpDistricts from "@/data/mp-districts.json";

export const dynamic = "force-dynamic";

const HomePage = async () => {
  const districts = await getDistricts();

  return (
    <>
      <SiteHeader />
      <main>
        <FaqSection requestCta={<RequestChangeSheet districts={districts} />} />
        <MpMap districts={districts} geo={mpDistricts as FeatureCollection} />
      </main>
      <SiteFooter />
      <ChatBot />
    </>
  );
};

export default HomePage;
