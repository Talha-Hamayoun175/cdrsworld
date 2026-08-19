import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-5 md:px-6 xl:px-8", className)}>
      {children}
    </div>
  );
}

export function Section({
  className,
  id,
  children,
  as: Tag = "section",
}: {
  className?: string;
  id?: string;
  children: React.ReactNode;
  as?: "section" | "div" | "header" | "footer";
}) {
  return (
    <Tag id={id} className={cn("py-16 md:py-24 xl:py-28", className)}>
      {children}
    </Tag>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  return (
    <div className={cn(align === "center" && "mx-auto max-w-3xl text-center")}>
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 text-xs font-bold uppercase tracking-[0.16em]",
            tone === "dark" ? "text-brand-accent" : "text-brand-primary",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-display text-3xl tracking-tight md:text-4xl xl:text-[2.5rem]",
          tone === "dark" ? "text-ink-inverse" : "text-ink",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 max-w-2xl text-lg font-medium leading-relaxed",
            align === "center" && "mx-auto",
            tone === "dark" ? "text-white/80" : "text-ink-secondary",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
