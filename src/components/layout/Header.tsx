"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { primaryNavigation } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

function navIsActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/about") return pathname === "/about" || pathname.startsWith("/about/");
  if (href === "/projects") return pathname === "/projects" || pathname.startsWith("/projects/");
  if (href === "/get-involved") {
    return pathname === "/get-involved" || pathname === "/donate";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const desktopNav = primaryNavigation.filter((item) => item.href !== "/");
  const activeMega = desktopNav.find((item) => item.label === openMenu && item.children?.length);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-surface shadow-soft transition-shadow",
        compact && "shadow-lift",
      )}
    >
      <div
        className={cn(
          "hidden overflow-hidden bg-brand-secondary-deep transition-all duration-300 ease-out md:block",
          compact ? "max-h-0 opacity-0" : "max-h-10 opacity-100",
        )}
        aria-hidden={compact}
        {...(compact ? { inert: true } : {})}
      >
        <Container className="flex h-9 items-center justify-between gap-6">
          <p className="text-[0.6875rem] font-medium tracking-[0.04em] text-white/75">
            501(c)(3) · EIN {siteConfig.ein} · Registered in the US & Pakistan
          </p>
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.external.benjiShop}
              className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-brand-accent hover:text-white"
            >
              The Benji Shop
            </a>
            <span className="h-3 w-px bg-white/20" aria-hidden />
            <SocialLinks variant="utility" size="sm" />
          </div>
        </Container>
      </div>

      <div onMouseLeave={() => setOpenMenu(null)}>
        <Container
          className={cn(
            "relative flex flex-nowrap items-center justify-between gap-4 border-b border-line/60 transition-[height] duration-300",
            compact ? "h-16" : "h-18 md:h-20",
          )}
        >
          <div className="relative z-10 shrink-0">
            <Logo compact={compact} />
          </div>

          <nav
            className="absolute left-1/2 z-0 hidden -translate-x-1/2 items-center xl:flex"
            aria-label="Primary"
          >
            {desktopNav.map((item) => {
              const active =
                item.label === "Get involved"
                  ? pathname === "/get-involved"
                  : navIsActive(pathname, item.href);
              if (!item.children) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onMouseEnter={() => setOpenMenu(null)}
                    className={cn(
                      "relative px-2.5 py-2 text-[0.8125rem] font-semibold tracking-wide transition-colors",
                      active ? "text-brand-secondary" : "text-ink-secondary hover:text-ink",
                    )}
                  >
                    {item.label}
                    <span
                      className={cn(
                        "absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-brand-accent transition-opacity",
                        active ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </Link>
                );
              }

              const expanded = openMenu === item.label;

              return (
                <div key={item.label} onMouseEnter={() => setOpenMenu(item.label)}>
                  <Link
                    href={item.href}
                    className={cn(
                      "relative inline-flex items-center gap-1 px-2.5 py-2 text-[0.8125rem] font-semibold tracking-wide transition-colors",
                      active || expanded ? "text-brand-secondary" : "text-ink-secondary hover:text-ink",
                    )}
                    aria-expanded={expanded}
                    aria-haspopup="true"
                    aria-controls={`${menuId}-mega`}
                    onFocus={() => setOpenMenu(item.label)}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn("size-3.5 opacity-70 transition-transform", expanded && "rotate-180")}
                      aria-hidden
                    />
                    <span
                      className={cn(
                        "absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-brand-accent transition-opacity",
                        active || expanded ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </Link>
                </div>
              );
            })}
          </nav>

          <div className="relative z-10 flex shrink-0 items-center gap-2">
            <Button href="/donate" size={compact ? "sm" : "md"} className="min-w-[5.5rem]">
              Donate
            </Button>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-md text-ink transition-colors hover:bg-canvas xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </Container>

        <AnimatePresence>
          {activeMega ? (
            <motion.div
              key={activeMega.label}
              id={`${menuId}-mega`}
              className="-mt-px"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <MegaMenu item={activeMega} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {open ? (
        <div id="mobile-navigation" className="absolute inset-x-0 top-full z-50 xl:hidden">
          <div className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-surface shadow-overlay">
            <Container className="flex min-h-full flex-col py-6">
              <nav aria-label="Mobile">
                <ul className="space-y-1">
                  {primaryNavigation.map((item) => (
                    <li key={item.label} className="border-b border-line/80 py-3">
                      <Link
                        href={item.href}
                        className={cn(
                          "text-lg font-semibold",
                          navIsActive(pathname, item.href) ? "text-brand-secondary" : "text-ink",
                        )}
                        onClick={() => setOpen(false)}
                      >
                        {item.label}
                      </Link>
                      {item.children ? (
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className="text-sm text-ink-secondary hover:text-brand-secondary"
                                onClick={() => setOpen(false)}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-auto space-y-5 pt-8">
                <p className="text-xs text-ink-muted">501(c)(3) · EIN {siteConfig.ein}</p>
                <a
                  href={siteConfig.external.benjiShop}
                  className="block text-sm font-semibold text-brand-secondary"
                >
                  The Benji Shop
                </a>
                <SocialLinks variant="plain" />
              </div>
            </Container>
          </div>
        </div>
      ) : null}
    </header>
  );
}
