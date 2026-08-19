import Link from "next/link";
import { Container } from "@/components/ui/Layout";
import { ImageWithOverlay } from "@/components/ui/ImageWithOverlay";
import { cn } from "@/lib/utils";

export function Breadcrumbs({
  items,
  tone = "light",
}: {
  items: { label: string; href?: string }[];
  tone?: "light" | "dark";
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              {item.href && !last ? (
                <Link
                  href={item.href}
                  className={cn(
                    "hover:underline",
                    tone === "dark" ? "text-white/80" : "text-ink-secondary",
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={tone === "dark" ? "text-white" : "text-ink"} aria-current="page">
                  {item.label}
                </span>
              )}
              {!last ? (
                <span className={tone === "dark" ? "text-white/50" : "text-ink-muted"} aria-hidden>
                  /
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  overlay = true,
  alignment = "left",
  theme = "photo",
  breadcrumb,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
  overlay?: boolean;
  alignment?: "left" | "center";
  theme?: "light" | "dark" | "photo";
  breadcrumb?: { label: string; href?: string }[];
}) {
  const onPhoto = theme === "photo" && Boolean(image);
  const dark = theme === "dark" || onPhoto;

  return (
    <header className={cn("relative overflow-hidden", onPhoto ? "min-h-[420px] md:min-h-[520px]" : theme === "dark" ? "bg-brand-secondary-deep" : "bg-canvas-soft")}>
      {onPhoto && image ? (
        <ImageWithOverlay
          src={image}
          alt=""
          overlay={overlay ? "strong" : "none"}
          priority
          className="absolute inset-0"
        />
      ) : null}
      <Container className="relative flex min-h-[inherit] flex-col justify-end py-16 md:py-24">
        {breadcrumb ? <Breadcrumbs items={breadcrumb} tone={dark ? "dark" : "light"} /> : null}
        <div className={cn("max-w-3xl", alignment === "center" && "mx-auto text-center")}>
          {eyebrow ? (
            <p
              className={cn(
                "mb-3 text-xs font-bold uppercase tracking-[0.16em]",
                dark ? "text-brand-accent" : "text-brand-primary",
              )}
            >
              {eyebrow}
            </p>
          ) : null}
          <h1
            className={cn(
              "font-display text-4xl font-extrabold tracking-tight md:text-5xl xl:text-6xl",
              dark ? "text-white" : "text-ink",
            )}
          >
            {title}
          </h1>
          {description ? (
            <p className={cn("mt-5 max-w-2xl text-lg font-medium leading-relaxed", dark ? "text-white/85" : "text-ink-secondary")}>
              {description}
            </p>
          ) : null}
        </div>
      </Container>
    </header>
  );
}
