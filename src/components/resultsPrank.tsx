"use client";

import Link from "next/link";
import { useEffect, useEffectEvent, useState } from "react";
import { DEVELOPER_URL } from "@/components/developerCredit";
import Button from "@/components/ui/button";

const MESSAGES = [
  { emoji: "🧘", text: "Bhai thoda patience rakho… aajayega." },
  { emoji: "😌", text: "Keep calm and wait. Results are meditating." },
  { emoji: "☕", text: "Jury abhi chai pe hai. Mat disturb karo." },
  {
    emoji: "🐢",
    text: "Slow and steady… PPT scores loading at tortoise speed.",
  },
  { emoji: "🤞", text: "Fingers crossed? Ours too. Still waiting." },
  { emoji: "📡", text: "Signal mila: “please wait a bit more, champ.”" },
  { emoji: "🫡", text: "Respect the process. Refreshing won't speed destiny." },
  { emoji: "🍿", text: "Grab popcorn. This announcement is fashionably late." },
] as const;

const FAKE_STATUS = [
  "Verifying district codes…",
  "Double-checking PPT slides…",
  "Counting applause claps…",
  "Asking ChatGPT for moral support…",
  "Syncing with Bhopal Wi‑Fi…",
  "Almost there (classic lie)…",
] as const;

const ResultsPrank = () => {
  const [msgIndex, setMsgIndex] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const [progress, setProgress] = useState(12);
  const [refreshCount, setRefreshCount] = useState(0);
  const [seconds, setSeconds] = useState(47);

  const tick = useEffectEvent(() => {
    setMsgIndex((i) => (i + 1) % MESSAGES.length);
    setStatusIndex((i) => (i + 1) % FAKE_STATUS.length);
    setProgress((p) => {
      if (p >= 97) return 18;
      return Math.min(97, p + Math.floor(Math.random() * 9) + 2);
    });
    setSeconds((s) => (s <= 3 ? 47 : s - 1));
  });

  useEffect(() => {
    const id = window.setInterval(() => tick(), 2800);
    return () => window.clearInterval(id);
  }, []);

  const message = MESSAGES[msgIndex];

  return (
    <section className="relative mx-auto flex min-h-[70dvh] max-w-2xl flex-col items-center px-4 py-12 sm:py-16">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(ellipse_at_top,#f15b4322,transparent_65%),linear-gradient(180deg,#0818540d,transparent)]"
        aria-hidden
      />

      <p className="text-xs font-semibold tracking-[0.1em] text-[#bc4717] uppercase">
        Mock portal · PPT round
      </p>

      <div
        className="mt-5 flex size-20 items-center justify-center rounded-full bg-[#081854] text-4xl shadow-[0_12px_32px_#08185433] motion-safe:animate-[pulse_2.4s_cubic-bezier(0.32,0.72,0,1)_infinite]"
        aria-hidden
      >
        {message.emoji}
      </div>

      <h1 className="mt-6 text-center text-balance text-3xl font-extrabold tracking-tight text-[#081854] sm:text-4xl">
        Results are coming…
        <span className="mt-1 block text-[#f15b43]">just not right now</span>
      </h1>

      <p
        className="mt-4 max-w-md text-center text-lg font-semibold text-[#1f2937] transition-opacity duration-300"
        key={message.text}
        style={{ transitionTimingFunction: "cubic-bezier(0.32, 0.72, 0, 1)" }}
      >
        <span aria-hidden>{message.emoji} </span>
        {message.text}
      </p>

      <p className="mt-2 max-w-sm text-center text-sm text-[#4a4a4a]">
        State Championship PPT Round results for VBYLD MP will drop when the
        universe (and the jury) are ready. Sit tight. Hydrate. Touch grass.
      </p>

      <div className="mt-8 w-full rounded-xl border border-[#e0e0e0] bg-white p-5 shadow-[0_8px_24px_#0f172a0f]">
        <div className="flex items-center justify-between gap-3 text-xs font-semibold tracking-wide text-[#4a4a4a] uppercase">
          <span>Live status</span>
          <span className="inline-flex items-center gap-1.5 text-[#bc4717] normal-case">
            <span
              className="size-1.5 rounded-full bg-[#f15b43] motion-safe:animate-pulse"
              aria-hidden
            />
            Waiting room
          </span>
        </div>

        <p
          className="mt-3 text-sm font-medium text-[#081854]"
          aria-live="polite"
        >
          {FAKE_STATUS[statusIndex]}
        </p>

        <div
          className="mt-4 h-3 overflow-hidden rounded-full bg-[#f0f0f0]"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-label="Fake results progress"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#081854] via-[#005696] to-[#f15b43] transition-[width] duration-700"
            style={{
              width: `${progress}%`,
              transitionTimingFunction: "cubic-bezier(0.32, 0.72, 0, 1)",
            }}
          />
        </div>
        <p className="mt-2 text-right text-xs tabular-nums text-[#4a4a4a]">
          {progress}% · ETA: {seconds}s (definitely accurate)
        </p>
      </div>

      <div className="mt-6 grid w-full gap-3 sm:grid-cols-3">
        {[
          { label: "Patience level", value: "Legendary 🏆" },
          { label: "Refresh attempts", value: String(refreshCount) },
          { label: "Chai cups drunk", value: "∞ ☕" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-[#e0e0e0] bg-[#f8f9fa] px-3 py-3 text-center"
          >
            <p className="text-[11px] font-semibold tracking-wide text-[#bc4717] uppercase">
              {stat.label}
            </p>
            <p className="mt-1 text-sm font-bold text-[#081854]">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button
          type="button"
          onClick={() => setRefreshCount((c) => c + 1)}
          className="min-w-[10rem]"
        >
          Refresh results 🔄
        </Button>
        <Button asChild variant="outline" className="min-w-[10rem]">
          <Link href="/">Back to event info</Link>
        </Button>
      </div>

      {refreshCount > 0 ? (
        <output className="mt-4 block max-w-md text-center text-sm text-[#4a4a4a]">
          {refreshCount === 1
            ? "Nice try. Still nothing. 😏"
            : refreshCount < 5
              ? `You've refreshed ${refreshCount} times. The scores noticed. They're still not ready.`
              : `Bro. ${refreshCount} refreshes. Even the progress bar is laughing. 😂`}
        </output>
      ) : null}

      <aside className="mt-10 w-full rounded-xl border border-dashed border-[#f15b43]/50 bg-[#f15b43]/08 px-4 py-5 text-center">
        <p className="text-sm font-semibold text-[#081854]">
          This is a mock website — not an official VBYLD / My Bharat portal.
        </p>
        <p className="mt-2 text-sm text-[#4a4a4a]">
          Looking for fun & entertainment? Follow{" "}
          <a
            href={DEVELOPER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#f15b43] underline underline-offset-2 hover:text-[#bc4717]"
          >
            @yuvagotlatent
          </a>{" "}
          on Instagram.
        </p>
        <Button asChild className="mt-4">
          <a href={DEVELOPER_URL} target="_blank" rel="noopener noreferrer">
            Follow @yuvagotlatent ✨
          </a>
        </Button>
      </aside>
    </section>
  );
};

export default ResultsPrank;
