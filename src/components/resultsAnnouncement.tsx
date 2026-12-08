import Link from "next/link";
import Button from "@/components/ui/button";
import {
  RESULTS_PDF_HREF,
  TOP_36_SHORTLIST,
  WAITING_LIST,
} from "@/data/top36Shortlist";
import { DEVELOPER_INSTAGRAM_URL, EVENT } from "@/lib/constants";

const ResultsAnnouncement = () => (
  <section className="relative mx-auto max-w-3xl px-4 py-10 sm:py-14">
    <div
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-[radial-gradient(ellipse_at_top,#f15b4322,transparent_65%),linear-gradient(180deg,#0818540d,transparent)]"
      aria-hidden
    />

    <p className="text-xs font-semibold tracking-[0.1em] text-[#bc4717] uppercase">
      Results out · National level shortlist
    </p>
    <h1 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-[#081854] sm:text-4xl">
      Top 36 participants for {EVENT.shortTitle}
    </h1>
    <p className="mt-3 max-w-2xl text-base text-[#4a4a4a]">
      Shortlisted for the VBYLD 2027 national level round from the Madhya
      Pradesh State Championship PPT round. Congrats to everyone who made the
      cut — and hang tight if you&apos;re on waiting.
    </p>

    <div className="mt-6 flex flex-wrap gap-3">
      <Button asChild>
        <a href={RESULTS_PDF_HREF} target="_blank" rel="noopener noreferrer">
          Download official PDF
        </a>
      </Button>
      <Button asChild variant="outline">
        <Link href="/">Back to event info</Link>
      </Button>
    </div>

    <div className="mt-10 overflow-hidden rounded-xl border border-[#e0e0e0] bg-white shadow-[0_8px_24px_#0f172a0f]">
      <div className="flex items-center justify-between gap-3 border-b border-[#e0e0e0] bg-[#081854] px-4 py-3 text-white">
        <h2 className="text-sm font-bold tracking-wide uppercase">
          Top 36 shortlist
        </h2>
        <span className="text-xs font-semibold text-white/70">
          {TOP_36_SHORTLIST.length} selected
        </span>
      </div>
      <ol className="divide-y divide-[#f0f0f0]">
        {TOP_36_SHORTLIST.map((name, index) => (
          <li
            key={name}
            className="flex items-center gap-3 px-4 py-2.5 text-sm sm:px-5"
          >
            <span className="w-8 shrink-0 text-xs font-bold tabular-nums text-[#bc4717]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="font-semibold text-[#081854]">{name}</span>
          </li>
        ))}
      </ol>
    </div>

    <div className="mt-6 overflow-hidden rounded-xl border border-dashed border-[#bdbdbd] bg-[#f8f9fa]">
      <div className="flex items-center justify-between gap-3 border-b border-[#e0e0e0] px-4 py-3">
        <h2 className="text-sm font-bold tracking-wide text-[#081854] uppercase">
          Waiting list
        </h2>
        <span className="text-xs font-semibold text-[#4a4a4a]">
          {WAITING_LIST.length} names
        </span>
      </div>
      <ol className="divide-y divide-[#e8e8e8]">
        {WAITING_LIST.map((name, index) => (
          <li
            key={name}
            className="flex items-center gap-3 px-4 py-2.5 text-sm sm:px-5"
          >
            <span className="w-8 shrink-0 text-xs font-bold tabular-nums text-[#9ca3af]">
              {String(index + 37).padStart(2, "0")}
            </span>
            <span className="font-medium text-[#4a4a4a]">{name}</span>
          </li>
        ))}
      </ol>
    </div>

    <aside className="mt-10 rounded-xl border border-dashed border-[#f15b43]/50 bg-[#f15b43]/08 px-4 py-5 text-center">
      <p className="text-sm font-semibold text-[#081854]">
        This is a mock website — not an official VBYLD / My Bharat portal.
      </p>
      <p className="mt-2 text-sm text-[#4a4a4a]">
        Looking for fun & entertainment? Follow{" "}
        <a
          href={DEVELOPER_INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#f15b43] underline underline-offset-2 hover:text-[#bc4717]"
        >
          @yuvagotlatent
        </a>{" "}
        on Instagram.
      </p>
      <Button asChild className="mt-4">
        <a
          href={DEVELOPER_INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Follow @yuvagotlatent ✨
        </a>
      </Button>
    </aside>
  </section>
);

export default ResultsAnnouncement;
