import type { Metadata } from "next";
import DeveloperCredit from "@/components/developerCredit";
import ResultsAnnouncement from "@/components/resultsAnnouncement";
import SiteHeader from "@/components/siteHeader";
import { EVENT } from "@/lib/constants";

const title =
  "Top 36 Results Out | State Championship PPT Round | VBYLD 2027 MP";
const description =
  "Official Top 36 shortlist for Viksit Bharat Young Leaders Dialogue (VBYLD) 2027 national level round from the Madhya Pradesh State Championship PPT Round — plus waiting list.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "VBYLD results",
    "VBYLD 2027 Top 36",
    "State Championship PPT Round",
    "Madhya Pradesh",
    "results announcement",
    "national level shortlist",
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
      <ResultsAnnouncement />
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
