"use client";

import Image from "next/image";
import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import Card, { CardDescription, CardTitle } from "@/components/ui/card";
import { EVENT } from "@/lib/constants";
import { useLocale } from "@/providers/localeProvider";

const EventInfo = () => {
  const { t } = useLocale();

  const facts = [
    { label: t.overview.labels.round, value: t.event.round },
    { label: t.overview.labels.dates, value: t.event.dates },
    { label: t.overview.labels.city, value: t.event.city },
  ];

  return (
    <section id="overview" className="mx-auto max-w-[1400px] px-4 py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge>{t.overview.badge}</Badge>
          <h2 className="mt-3 text-3xl font-bold text-[#081854]">
            {t.overview.title}
          </h2>
          <p className="mt-2 max-w-2xl text-base text-[#4a4a4a]">
            {t.overview.body}
          </p>
        </div>
        <Button variant="outline" asChild>
          <a href={EVENT.programUrl} target="_blank" rel="noopener noreferrer">
            {t.overview.officialPage}
          </a>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact) => (
          <Card key={fact.label} className="hover:translate-y-0">
            <p className="text-xs font-semibold tracking-[0.05em] text-[#bc4717] uppercase">
              {fact.label}
            </p>
            <CardTitle className="mt-2 text-lg">{fact.value}</CardTitle>
          </Card>
        ))}
        <Card className="hover:translate-y-0">
          <p className="text-xs font-semibold tracking-[0.05em] text-[#bc4717] uppercase">
            {t.overview.labels.venue}
          </p>
          <CardTitle className="mt-2 text-lg">{t.event.venue}</CardTitle>
          <a
            href={EVENT.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm font-semibold text-[#005696] underline underline-offset-2 hover:text-[#1937b2]"
          >
            {t.event.mapsCta}
          </a>
        </Card>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="hover:translate-y-0">
          <CardTitle>{t.overview.helpTitle}</CardTitle>
          <CardDescription className="mt-2">
            {t.overview.helpBody}
          </CardDescription>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild>
              <a
                href={EVENT.admin.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {EVENT.admin.name} · WhatsApp
              </a>
            </Button>
            <Button variant="secondary" asChild>
              <a
                href={EVENT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.overview.whatsappInvite}
              </a>
            </Button>
          </div>
        </Card>
        <div className="relative min-h-56 overflow-hidden rounded-[18px] border border-[#e0e0e0]">
          <Image
            src="/all_info.jpeg"
            alt="VBYLD programme information"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </div>
      </div>
    </section>
  );
};

export default EventInfo;
