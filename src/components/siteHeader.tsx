"use client";

import Image from "next/image";
import Link from "next/link";
import DeveloperCredit from "@/components/developerCredit";
import { WhatsApp } from "@/components/svg/whatsapp";
import Button from "@/components/ui/button";
import { EVENT } from "@/lib/constants";
import { useLocale } from "@/providers/localeProvider";

const SiteHeader = () => {
  const { t, toggleLocale } = useLocale();

  const links = [
    { href: "/#top", label: t.nav.faq },
    { href: "/#map-teams", label: t.nav.mapTeams },
    { href: "/request", label: t.nav.request },
    { href: "/#ask", label: t.nav.ask },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#e0e0e0] bg-[#081854] text-white shadow-lg">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 px-4">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Image
            src="/mybharatlogo_opt_2x.png"
            alt="My Bharat"
            width={120}
            height={36}
            className="h-8 w-auto"
            priority
          />
          <span className="hidden truncate text-sm font-semibold tracking-wide sm:inline">
            {EVENT.shortTitle} · MP
          </span>
        </Link>
        <nav className="hidden items-center gap-4 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-white/90 transition-colors hover:text-[#f15b43]"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Button
            type="button"
            variant="outline"
            className="border-white/30 bg-transparent text-white hover:bg-white/10"
            onClick={toggleLocale}
            aria-label={t.langToggleAria}
          >
            {t.langToggle}
          </Button>
          <Button asChild size="icon" aria-label={t.nav.whatsapp}>
            <a
              href={EVENT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsApp className="size-5" aria-hidden />
            </a>
          </Button>
        </div>
      </div>
      <div className="border-t border-white/15 bg-[#081854]">
        <div className="mx-auto flex max-w-[1400px] items-center px-4 py-2">
          <DeveloperCredit />
        </div>
      </div>
    </header>
  );
};

export default SiteHeader;
