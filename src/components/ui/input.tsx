import type { InputHTMLAttributes } from "react";
import cn from "@/lib/cn";

const Input = ({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) => (
  <input
    className={cn(
      "h-10 w-full rounded-md border border-[#bdbdbd] bg-white px-3 text-base text-[#1f2937] outline-none transition-colors placeholder:text-[#4a4a4a]/70 focus:border-[#f15b43] focus:ring-2 focus:ring-[#f15b43]/25",
      className,
    )}
    {...props}
  />
);

export default Input;
