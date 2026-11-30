import Image from "next/image";
import cn from "@/lib/cn";
import { dicebearUrl } from "@/lib/dicebear";

type DicebearAvatarProps = {
  seed: string;
  alt?: string;
  size?: number;
  className?: string;
};

const DicebearAvatar = ({
  seed,
  alt,
  size = 32,
  className,
}: DicebearAvatarProps) => (
  <Image
    src={dicebearUrl(seed)}
    alt={alt ?? seed}
    width={size}
    height={size}
    unoptimized
    className={cn(
      "shrink-0 rounded-full border border-[#e0e0e0] bg-white",
      className,
    )}
  />
);

export default DicebearAvatar;
