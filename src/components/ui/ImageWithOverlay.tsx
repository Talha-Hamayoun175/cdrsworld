import Image from "next/image";
import { cn } from "@/lib/utils";

export function ImageWithOverlay({
  src,
  alt,
  className,
  overlay = "default",
  priority = false,
  zoom = true,
  sizes = "(min-width: 1280px) 1280px, 100vw",
}: {
  src: string;
  alt: string;
  className?: string;
  overlay?: "none" | "default" | "strong";
  priority?: boolean;
  zoom?: boolean;
  sizes?: string;
}) {
  return (
    <div className={cn("group relative overflow-hidden bg-brand-secondary-deep", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cn("object-cover", zoom && "transition-transform duration-700 group-hover:scale-105")}
      />
      {overlay !== "none" ? (
        <div
          className={cn(
            "absolute inset-0",
            overlay === "strong" ? "bg-[var(--color-overlay-strong)]" : "bg-[var(--color-overlay)]",
          )}
        />
      ) : null}
    </div>
  );
}
