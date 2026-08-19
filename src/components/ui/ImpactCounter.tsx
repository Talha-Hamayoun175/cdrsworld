"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { formatNumber, cn } from "@/lib/utils";
import type { ImpactMetric } from "@/types";

export function ImpactCounter({
  metric,
  className,
  size = "md",
  tone = "inherit",
}: {
  metric: ImpactMetric;
  className?: string;
  size?: "md" | "lg" | "xl";
  tone?: "inherit" | "light" | "dark";
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 0 : 1600;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = duration === 0 ? 1 : Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setValue(Math.round(metric.value * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, metric.value]);

  const labelTone =
    tone === "dark" ? "text-white/70" : tone === "light" ? "text-ink-secondary" : "text-current/75";

  return (
    <div className={cn("min-w-0", className)}>
      <p
        ref={ref}
        className={cn(
          "leading-none tabular-nums tracking-tight",
          size === "xl"
            ? "font-display text-[clamp(2.75rem,6vw,4.75rem)] font-extrabold"
            : size === "lg"
              ? "font-display text-[clamp(1.85rem,2vw,2.55rem)] font-bold"
              : "font-display text-[clamp(1.7rem,1.6vw,2.15rem)] font-bold",
        )}
      >
        {formatNumber(value)}
        {metric.suffix ? <span className="text-brand-accent">{metric.suffix}</span> : null}
      </p>
      <p className={cn("mt-3 text-sm leading-snug md:text-[0.95rem] md:leading-snug", labelTone)}>
        {metric.label}
      </p>
    </div>
  );
}
