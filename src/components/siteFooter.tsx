"use client";

import { EVENT } from "@/lib/constants";
import { useLocale } from "@/providers/localeProvider";

const SiteFooter = () => {
  const { t } = useLocale();

  return (
    <footer className="mt-auto border-t border-[#e0e0e0] bg-[#081854] text-white">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold">{EVENT.shortTitle} · Madhya Pradesh</p>
          <p className="text-sm text-white/80">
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
        <div className="text-sm text-white/80">
          {t.footer.admin}: {EVENT.admin.name} ·{" "}
          <a
            className="underline hover:text-[#f15b43]"
            href={EVENT.admin.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp {EVENT.admin.phone}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
