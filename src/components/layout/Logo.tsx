import Image from "next/image";
import Link from "next/link";
import { media } from "@/data/media";
import { cn } from "@/lib/utils";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="CDRS World home">
      <Image
        src={media.logo}
        alt="CDRS — In Times of Need"
        width={compact ? 148 : 176}
        height={compact ? 46 : 55}
        className={cn(
          "h-auto transition-[width] duration-200",
          compact ? "w-[132px] md:w-[148px]" : "w-[148px] md:w-[176px]",
        )}
        priority
      />
    </Link>
  );
}
