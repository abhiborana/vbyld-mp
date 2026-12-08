import type { Metadata } from "next";
import DeveloperCredit from "@/components/developerCredit";
import ResultsPrank from "@/components/resultsPrank";
import SiteHeader from "@/components/siteHeader";
import { EVENT } from "@/lib/constants";

const title =
  "Results Announcement | State Championship PPT Round | VBYLD 2027 MP";
const description =
  "Results announcement for Viksit Bharat Young Leaders Dialogue (VBYLD) Madhya Pradesh State Championship PPT Round. Check PPT challenge outcomes, selected teams, and official updates.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "VBYLD results",
    "VBYLD 2027",
    "State Championship PPT Round",
    "Madhya Pradesh",
    "results announcement",
    "Viksit Bharat Young Leaders Dialogue",
    "PPT challenge results",
    "MP State Championship",
    "My Bharat",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    siteName: EVENT.shortTitle,
    images: [
      {
        url: "/mybharatlogo_opt_2x.png",
        width: 240,
        height: 72,
        alt: "My Bharat · VBYLD",
      },
    ],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/mybharatlogo_opt_2x.png"],
  },
  alternates: {
    canonical: "/results",
  },
  category: "Education",
};

const ResultsPage = () => (
  <>
    <SiteHeader />
    <main>
      <ResultsPrank />
    </main>
    <footer className="mt-auto border-t border-[#e0e0e0] bg-[#081854] text-white">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 px-4 py-8">
        <p className="text-sm text-white/80">
          Mock results page · not affiliated with official VBYLD administration.
        </p>
        <DeveloperCredit className="border-t border-white/15 pt-4" />
      </div>
    </footer>
  </>
);

export default ResultsPage;
