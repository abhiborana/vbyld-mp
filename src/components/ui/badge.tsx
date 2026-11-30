import type { HTMLAttributes } from "react";
import cn from "@/lib/cn";

const Badge = ({ className, ...props }: HTMLAttributes<HTMLSpanElement>) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full bg-[#bc4717] px-2 py-1 text-xs font-semibold tracking-[0.05em] text-white uppercase",
      className,
    )}
    {...props}
  />
);

export default Badge;
