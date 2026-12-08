"use client";

import cn from "@/lib/cn";
import { useLocale } from "@/providers/localeProvider";
import { Heart } from "lucide-react";

export const DEVELOPER_URL = "https://www.instagram.com/yuvagotlatent";

type DeveloperCreditProps = {
  className?: string;
  tone?: "light" | "dark";
};

const DeveloperCredit = ({
  className,
  tone = "dark",
}: DeveloperCreditProps) => {
  const { t } = useLocale();
  const isLight = tone === "light";

  return (
    <p
      className={cn(
        "flex flex-wrap items-center gap-1.5 text-sm",
        isLight ? "text-[#4a4a4a]" : "text-white/70",
        className,
      )}
    >
      <span>{t.footer.madeWith}</span>
      <Heart className="size-3.5 fill-[#f15b43] text-[#f15b43]" aria-hidden />
      <a
        href={DEVELOPER_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "font-semibold underline underline-offset-2 hover:text-[#f15b43]",
          isLight ? "text-[#081854]" : "text-white",
        )}
      >
        {t.footer.developer}
      </a>
    </p>
  );
};

export default DeveloperCredit;
