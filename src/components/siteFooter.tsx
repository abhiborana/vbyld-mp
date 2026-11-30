"use client";

import DeveloperCredit from "@/components/developerCredit";
import { WhatsApp } from "@/components/svg/whatsapp";
import { EVENT } from "@/lib/constants";
import { interpolate } from "@/lib/i18n/dictionaries";
import { useLocale } from "@/providers/localeProvider";

const SiteFooter = () => {
  const { t } = useLocale();
  const adminLabel = interpolate(t.cta.admin, { name: EVENT.admin.name });

  return (
    <footer className="mt-auto border-t border-[#e0e0e0] bg-[#081854] text-white">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-8">
        <div>
          <p className="font-semibold">{EVENT.shortTitle} · Madhya Pradesh</p>
          <p className="mt-1 text-sm text-white/80">
            {t.event.dates} · {t.event.city} ·{" "}
            <a
              href={EVENT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#f15b43]"
            >
              {t.event.venue}
            </a>
          </p>
        </div>
        <p className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
          <span>
            {t.footer.admin}: {EVENT.admin.name}
          </span>
          <span aria-hidden>·</span>
          <a
            href={EVENT.admin.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 underline hover:text-[#f15b43]"
            aria-label={adminLabel}
          >
            <WhatsApp className="size-4" aria-hidden />
            {EVENT.admin.phone}
          </a>
        </p>
        <DeveloperCredit className="border-t border-white/15 pt-4" />
      </div>
    </footer>
  );
};

export default SiteFooter;
