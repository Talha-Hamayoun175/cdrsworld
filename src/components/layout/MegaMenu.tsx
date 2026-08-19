"use client";

import type { ComponentType } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Clock,
  Droplets,
  FileText,
  Hammer,
  Handshake,
  HeartHandshake,
  HeartPulse,
  Home,
  Landmark,
  Megaphone,
  PawPrint,
  Siren,
  User,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { featuredWorkHrefs } from "@/data/navigation";
import { projects } from "@/data/projects";
import { easeOut, fadeUp, staggerChildren } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { NavigationItem } from "@/types";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  "/about": BookOpen,
  "/about/history": Clock,
  "/about/founder": User,
  "/about/team": Users,
  "/about/ambassadors": Megaphone,
  "/about/reports": FileText,
  "/projects/clean-water": Droplets,
  "/projects/healthcare": HeartPulse,
  "/projects/disaster-response": Siren,
  "/projects/house-of-blessings": Home,
  "/projects/animal-welfare": PawPrint,
  "/projects/food-relief": UtensilsCrossed,
  "/projects/construction": Hammer,
  "/projects/wipe-out-thirst": Droplets,
  "/donate": HeartHandshake,
  "/get-involved#volunteer": Handshake,
  "/get-involved#fundraise": Landmark,
  "/get-involved#partner": Building2,
};

const featured: Record<
  string,
  { eyebrow: string; title: string; description: string; href: string; cta: string }
> = {
  "Our mission": {
    eyebrow: "Who we are",
    title: "Restoring hope.",
    description: "A humanitarian organization that answers real needs — in disasters and in the long work that follows.",
    href: "/about",
    cta: "Our story",
  },
  "Our work": {
    eyebrow: "Programs",
    title: "Work that stays.",
    description: "From wells and clinics to flood logistics and animal ambulances — each program is a real, ongoing operation.",
    href: "/projects",
    cta: "Explore our work",
  },
  "How you can help": {
    eyebrow: "Stand with CDRS",
    title: "Give a little. Help a lot.",
    description: "Give, volunteer, raise funds, or build an institutional partnership. All of it keeps programs running.",
    href: "/donate",
    cta: "Donate",
  },
};

function WorkMega({ item }: { item: NavigationItem }) {
  const children = item.children ?? [];
  const featuredLinks = featuredWorkHrefs
    .map((href) => children.find((child) => child.href === href))
    .filter(Boolean) as NavigationItem[];
  const moreLinks = children.filter((child) => !featuredWorkHrefs.includes(child.href as (typeof featuredWorkHrefs)[number]));

  return (
    <div className="hidden border-t border-line bg-surface shadow-overlay xl:block">
      <Container className="py-7">
        <motion.div
          className="grid grid-cols-5 gap-3"
          variants={staggerChildren}
          initial="hidden"
          animate="visible"
        >
          {featuredLinks.map((child) => {
            const project = projects.find((entry) => entry.href === child.href);
            return (
              <motion.div key={child.href} variants={fadeUp}>
                <Link href={child.href} className="group relative block overflow-hidden rounded-lg">
                  <div className="relative aspect-[4/5] bg-brand-secondary-deep">
                    {project ? (
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="220px"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    ) : null}
                    <div className="absolute inset-0 bg-linear-to-t from-brand-secondary-deep via-brand-secondary-deep/35 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="font-semibold text-white">{child.label}</p>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/75">{child.description}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">More programs</span>
            {moreLinks.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                className="font-semibold text-ink-secondary transition-colors hover:text-brand-secondary"
              >
                {child.label}
              </Link>
            ))}
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-secondary transition-transform hover:translate-x-0.5"
          >
            See all programs
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </Container>
    </div>
  );
}

function TextMega({ item }: { item: NavigationItem }) {
  const children = item.children ?? [];
  const promo = featured[item.label];

  return (
    <div className="hidden border-t border-line bg-surface shadow-overlay xl:block">
      <Container className="grid gap-8 py-8 lg:grid-cols-12">
        <motion.div
          className={cn("grid gap-1 sm:grid-cols-2", promo ? "lg:col-span-8" : "lg:col-span-12")}
          variants={staggerChildren}
          initial="hidden"
          animate="visible"
        >
          {children.map((child) => {
            const Icon = icons[child.href];
            return (
              <motion.div key={child.href} variants={fadeUp}>
                <Link
                  href={child.href}
                  className="group flex gap-3.5 rounded-lg p-3.5 transition-colors hover:bg-canvas"
                >
                  <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-brand-primary-soft text-brand-secondary transition-colors duration-300 group-hover:bg-brand-accent group-hover:text-brand-accent-ink">
                    {Icon ? <Icon className="size-4" /> : null}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink group-hover:text-brand-secondary">
                      {child.label}
                    </span>
                    {child.description ? (
                      <span className="mt-1 block text-sm leading-snug text-ink-muted">{child.description}</span>
                    ) : null}
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {promo ? (
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: easeOut }}
          >
            <div className="flex h-full flex-col justify-between rounded-lg bg-brand-secondary-deep p-6 text-white">
              <div>
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-brand-accent">
                  {promo.eyebrow}
                </p>
                <p className="mt-3 font-display text-2xl tracking-tight">{promo.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{promo.description}</p>
              </div>
              <Button
                href={promo.href}
                variant={item.label === "How you can help" ? "dark" : "light"}
                className="mt-8 w-full"
              >
                {promo.cta}
                <ArrowRight className="size-4" aria-hidden />
              </Button>
            </div>
          </motion.div>
        ) : null}
      </Container>
    </div>
  );
}

export function MegaMenu({ item }: { item: NavigationItem }) {
  if (item.label === "Our work") {
    return <WorkMega item={item} />;
  }
  return <TextMega item={item} />;
}
