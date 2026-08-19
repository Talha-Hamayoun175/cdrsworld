import { Instagram, Facebook, Linkedin, Youtube } from "lucide-react";
import { socialLinks } from "@/data/navigation";
import { cn } from "@/lib/utils";

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M18.9 2H22l-6.8 7.8L22.6 22h-6.5l-4.3-6.4L7 22H3.9l7.3-8.3L1.6 2h6.6l3.9 5.8L18.9 2Zm-1.1 18h1.8L6.3 3.9H4.4L17.8 20Z"
      />
    </svg>
  );
}

const icons = {
  Instagram,
  Facebook,
  X: XIcon,
  LinkedIn: Linkedin,
  YouTube: Youtube,
};

export function SocialLinks({
  className,
  variant = "plain",
  size = "md",
}: {
  className?: string;
  variant?: "plain" | "muted" | "on-dark" | "utility";
  size?: "sm" | "md";
}) {
  return (
    <ul className="flex items-center gap-1">
      {socialLinks.map((link) => {
        const Icon = icons[link.label as keyof typeof icons];
        return (
          <li key={link.href}>
            <a
              href={link.href}
              className={cn(
                "inline-flex items-center justify-center rounded-md transition-colors",
                size === "sm" ? "size-8" : "size-9",
                variant === "on-dark" &&
                  "border border-white/15 text-white/80 hover:border-brand-accent hover:text-brand-accent",
                variant === "utility" && "text-white/70 hover:text-brand-accent",
                variant === "muted" && "text-ink-muted hover:bg-canvas hover:text-brand-secondary",
                variant === "plain" && "hover:text-brand-accent",
                className,
              )}
              aria-label={link.label}
              target="_blank"
              rel="noreferrer"
            >
              {Icon ? <Icon className={size === "sm" ? "size-3.5" : "size-4"} /> : link.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
