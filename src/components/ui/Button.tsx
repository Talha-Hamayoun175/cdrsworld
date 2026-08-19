import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-brand-accent text-brand-accent-ink hover:bg-brand-accent-strong shadow-soft",
  secondary:
    "bg-brand-primary text-ink-inverse hover:bg-brand-primary-strong",
  outline:
    "border border-line bg-transparent text-ink hover:border-brand-secondary hover:text-brand-secondary",
  ghost: "bg-transparent text-ink hover:text-brand-primary",
  dark: "bg-brand-accent text-brand-accent-ink hover:bg-white",
  light: "bg-surface text-brand-secondary-deep hover:bg-brand-accent",
} as const;

const sizes = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-[52px] px-7 text-base",
} as const;

type ButtonProps = {
  href?: string;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "href" | "onClick">;

function buttonClass(
  variant: keyof typeof variants,
  size: keyof typeof sizes,
  className?: string,
) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-md font-sans font-semibold tracking-wide transition-colors duration-200 disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}

export function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  type = "button",
  onClick,
  ...props
}: ButtonProps) {
  const classes = buttonClass(variant, size, className);

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  );
}

export function LinkButton(props: ButtonProps & { href: string }) {
  return <Button {...props} />;
}
