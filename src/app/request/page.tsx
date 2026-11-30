import { getDistricts } from "@/actions/roster";
import MyRequestsClient from "@/components/myRequestsClient";
import SiteFooter from "@/components/siteFooter";
import SiteHeader from "@/components/siteHeader";

const RequestPage = async () => {
  const districts = await getDistricts();

  return (
    <>
      <SiteHeader />
      <main>
        <MyRequestsClient districts={districts} />
      </main>
      <SiteFooter />
    </>
  );
};

export default RequestPage;
