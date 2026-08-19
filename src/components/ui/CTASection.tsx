import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { cn } from "@/lib/utils";

export function CTASection({
  eyebrow = "Get involved",
  title,
  description,
  primaryLabel = "Donate",
  primaryHref = "/donate",
  secondaryLabel,
  secondaryHref,
  tone = "navy",
}: {
  eyebrow?: string;
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  tone?: "navy" | "paper";
}) {
  return (
    <section className={cn(tone === "navy" ? "bg-brand-secondary-deep" : "bg-canvas")}>
      <Container className="py-16 md:py-24">
        <div className="max-w-3xl">
          <p
            className={cn(
              "mb-3 text-xs font-bold uppercase tracking-[0.16em]",
              tone === "navy" ? "text-brand-accent" : "text-brand-primary",
            )}
          >
            {eyebrow}
          </p>
          <h2
            className={cn(
              "font-display text-3xl font-bold tracking-tight md:text-4xl",
              tone === "navy" ? "text-white" : "text-ink",
            )}
          >
            {title}
          </h2>
          <p
            className={cn(
              "mt-4 text-lg font-medium leading-relaxed",
              tone === "navy" ? "text-white/80" : "text-ink-secondary",
            )}
          >
            {description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={primaryHref} variant={tone === "navy" ? "dark" : "primary"} size="lg">
              {primaryLabel}
            </Button>
            {secondaryLabel && secondaryHref ? (
              <Button href={secondaryHref} variant={tone === "navy" ? "light" : "outline"} size="lg">
                {secondaryLabel}
                <ArrowRight className="size-4" aria-hidden />
              </Button>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
