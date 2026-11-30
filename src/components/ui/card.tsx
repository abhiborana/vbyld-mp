import type { HTMLAttributes } from "react";
import cn from "@/lib/cn";

const Card = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "rounded-[18px] border border-[#e0e0e0] bg-white p-4 shadow-[0_8px_24px_#0f172a0f] transition-[transform,box-shadow] duration-250 hover:-translate-y-0.5 hover:shadow-[0_6px_14px_#bc471747]",
      className,
    )}
    {...props}
  />
);

const CardTitle = ({
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) => (
  <h3
    className={cn("text-xl font-semibold text-[#081854]", className)}
    {...props}
  />
);

const CardDescription = ({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn("text-base text-[#4a4a4a]", className)} {...props} />
);

export { CardTitle, CardDescription };
export default Card;
