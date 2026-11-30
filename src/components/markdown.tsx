"use client";

import type { ComponentProps } from "react";
import { Streamdown } from "streamdown";
import { cn } from "@/lib/utils";
import "streamdown/styles.css";

const Markdown = ({
  className,
  children,
  ...props
}: ComponentProps<typeof Streamdown>) => (
  <div
    className={cn(
      "max-w-none text-sm leading-relaxed text-[#1f2937] [&_a]:font-medium [&_a]:text-[#005696] [&_a]:underline [&_a]:underline-offset-2 [&_code]:rounded [&_code]:bg-[#f2f2f2] [&_code]:px-1 [&_em]:italic [&_li]:my-1 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:my-2 [&_p:first-child]:mt-0 [&_p:last-child]:mb-0 [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-[#081854] [&_pre]:p-3 [&_pre]:text-white [&_strong]:font-semibold [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5",
      className,
    )}
  >
    <Streamdown {...props}>{children}</Streamdown>
  </div>
);

export default Markdown;
