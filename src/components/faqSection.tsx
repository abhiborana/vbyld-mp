"use client";

import { ChevronDown, FileText, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import Button from "@/components/ui/button";
import { EVENT, RESOURCES } from "@/lib/constants";
import { useLocale } from "@/providers/localeProvider";

type FaqSectionProps = {
  requestCta?: ReactNode;
};

const FaqSection = ({ requestCta }: FaqSectionProps) => {
  const { t } = useLocale();

  return (
    <section id="top" className="mx-auto max-w-3xl px-4 py-8 sm:py-10">
      <p className="text-xs font-semibold tracking-[0.08em] text-[#bc4717] uppercase">
        {t.faq.eyebrow}
      </p>
      <h1 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-[#081854] sm:text-4xl">
        {t.faq.title}
      </h1>
      <p className="mt-2 text-base text-[#4a4a4a]">{t.faq.support}</p>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#081854]">
        <span className="font-semibold">{t.event.dates}</span>
        <span className="text-[#bdbdbd]">·</span>
        <a
          href={EVENT.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-[#005696] underline-offset-2 hover:underline"
        >
          <MapPin className="size-3.5" aria-hidden />
          {t.event.venue}
        </a>
      </div>

      {requestCta ? <div className="mt-5">{requestCta}</div> : null}

      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {t.faq.quickFacts.map((fact) => (
          <div
            key={fact.label}
            className="rounded-md border border-[#e0e0e0] bg-white px-3 py-2.5"
          >
            <p className="text-[11px] font-semibold tracking-wide text-[#bc4717] uppercase">
              {fact.label}
            </p>
            <p className="mt-1 text-sm font-semibold leading-snug text-[#081854]">
              {fact.value}
            </p>
          </div>
        ))}
      </div>

      <h2 className="mt-8 text-xl font-bold text-[#081854]">{t.faq.heading}</h2>
      <p className="mt-1 text-sm text-[#4a4a4a]">{t.faq.hint}</p>

      <div className="mt-4 divide-y divide-[#e0e0e0] overflow-hidden rounded-md border border-[#e0e0e0] bg-white">
        {t.faq.items.map((item) => (
          <details key={item.q} className="group">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-[#081854] marker:content-none [&::-webkit-details-marker]:hidden">
              <span>{item.q}</span>
              <ChevronDown
                className="mt-0.5 size-4 shrink-0 text-[#4a4a4a] transition-transform group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <p className="px-4 pb-4 text-sm leading-relaxed whitespace-pre-line text-[#4a4a4a]">
              {item.a}
            </p>
          </details>
        ))}
      </div>

      <div className="mt-6 rounded-md border border-[#e0e0e0] bg-[#f8f9fa] p-4">
        <h3 className="text-sm font-bold text-[#081854]">{t.faq.filesTitle}</h3>
        <ul className="mt-3 space-y-2">
          {RESOURCES.map((resource) => {
            const copy = t.resources.items[resource.id];
            return (
              <li key={resource.id}>
                <a
                  href={resource.href}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-semibold text-[#005696] underline-offset-2 hover:underline"
                >
                  <FileText className="size-4 shrink-0" aria-hidden />
                  <span>
                    {copy.title}{" "}
                    <span className="font-normal text-[#4a4a4a]">
                      ({resource.type})
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <Button variant="outline" className="mt-4 w-full sm:w-auto" asChild>
          <a href={EVENT.programUrl} target="_blank" rel="noopener noreferrer">
            {t.faq.officialPage}
          </a>
        </Button>
      </div>

      <p className="mt-6 text-sm text-[#4a4a4a]">{t.faq.stillStuck}</p>
    </section>
  );
};

export default FaqSection;
