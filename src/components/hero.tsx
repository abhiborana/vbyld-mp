"use client";

import Image from "next/image";
import Button from "@/components/ui/button";
import { EVENT } from "@/lib/constants";
import { interpolate } from "@/lib/i18n/dictionaries";
import { useLocale } from "@/providers/localeProvider";

const Hero = () => {
  const { t } = useLocale();

  return (
    <section id="top" className="relative min-h-[100dvh] overflow-hidden">
      <Image
        src="/VBYLD-2027_main_banner.jpeg"
        alt="VBYLD 2027 banner"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#081854]/88 via-[#081854]/72 to-[#081854]/35" />
      <div className="relative mx-auto flex min-h-[100dvh] max-w-[1400px] flex-col justify-end px-4 pb-16 pt-28 sm:pb-20">
        <p className="mb-3 text-sm font-semibold tracking-[0.08em] text-white/90 uppercase">
          {t.hero.eyebrow}
        </p>
        <h1 className="max-w-3xl text-balance text-4xl leading-tight font-extrabold tracking-[0.02em] text-white sm:text-5xl">
          <span className="text-white">{t.hero.line1}</span>
          <span className="text-[#f15b43]">{t.hero.line2}</span>
        </h1>
        <p className="mt-4 max-w-xl text-lg text-white/90">
          {interpolate(t.hero.support, {
            dates: t.event.dates,
            city: t.event.city,
          })}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <a
              href={EVENT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.hero.whatsappCta}
            </a>
          </Button>
          <Button variant="secondary" asChild>
            <a
              href={EVENT.admin.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {interpolate(t.hero.adminWhatsappCta, {
                name: EVENT.admin.name,
              })}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
