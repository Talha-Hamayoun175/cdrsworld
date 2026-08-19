import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project, Story, TeamMember, DocumentItem, DonationMethod } from "@/types";
import { formatNumber, cn } from "@/lib/utils";

export function ProjectCard({
  project,
  variant = "full",
}: {
  project: Project;
  variant?: "full" | "compact" | "featured";
}) {
  if (variant === "featured") {
    return (
      <article className="group relative h-full min-h-72 overflow-hidden rounded-xl bg-brand-secondary-deep">
        <Link href={project.href} className="flex h-full min-h-72 flex-col justify-end">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-t from-brand-secondary-deep via-brand-secondary-deep/40 to-transparent" />
          <div className="relative z-10 p-6 md:p-8">
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-brand-accent">
              {project.category}
            </p>
            <h3 className="mt-2 font-display text-2xl text-white md:text-3xl">{project.name}</h3>
            <p className="mt-2 max-w-md text-sm font-medium leading-relaxed text-white/80">{project.summary}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent transition-transform duration-300 group-hover:translate-x-1">
              Learn more <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </div>
        </Link>
      </article>
    );
  }

  const compact = variant === "compact";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-surface shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link href={project.href} className="flex h-full flex-col">
        <div className={cn("relative overflow-hidden bg-brand-primary-soft", compact ? "aspect-4/3" : "aspect-16/10")}>
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <span className="absolute bottom-3 left-3 rounded-md bg-surface/95 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-brand-secondary">
            {project.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl text-ink md:text-2xl">{project.name}</h3>
          {compact ? (
            <p className="mt-2 line-clamp-2 flex-1 text-sm font-medium leading-relaxed text-ink-secondary">
              {project.summary}
            </p>
          ) : (
            <p className="mt-2 flex-1 text-ink-secondary">{project.summary}</p>
          )}
          {!compact && project.impact ? (
            <p className="mt-4 text-sm font-semibold text-brand-secondary">
              {formatNumber(project.impact.value)}
              {project.impact.suffix} {project.impact.label}
            </p>
          ) : null}
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-secondary transition-transform duration-300 group-hover:translate-x-1">
            Learn more <ArrowUpRight className="size-4" aria-hidden />
          </span>
        </div>
      </Link>
    </article>
  );
}

export function StoryCard({
  story,
  variant = "standard",
}: {
  story: Story;
  variant?: "standard" | "featured";
}) {
  if (variant === "featured") {
    return (
      <article className="group relative h-full min-h-80 overflow-hidden rounded-xl bg-brand-secondary-deep">
        <Link href={`/stories/${story.slug}`} className="flex h-full min-h-80 flex-col justify-end">
          <Image
            src={story.image}
            alt={story.imageAlt}
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-t from-brand-secondary-deep via-brand-secondary-deep/50 to-transparent" />
          <div className="relative z-10 p-6 md:p-8">
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-brand-accent">
              {story.category}
            </p>
            <h3 className="mt-3 max-w-lg font-display text-2xl text-white md:text-4xl">{story.title}</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80 md:text-base">{story.excerpt}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-accent transition-transform duration-300 group-hover:translate-x-1">
              Read the story <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-surface shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link href={`/stories/${story.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-16/10 overflow-hidden">
          <Image
            src={story.image}
            alt={story.imageAlt}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <span className="absolute bottom-3 left-3 rounded-md bg-surface/95 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-brand-secondary">
            {story.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5 md:p-6">
          <h3 className="font-display text-xl text-ink md:text-2xl">{story.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary md:text-base">{story.excerpt}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-secondary transition-transform duration-300 group-hover:translate-x-1">
            Read the story <ArrowUpRight className="size-4" aria-hidden />
          </span>
        </div>
      </Link>
    </article>
  );
}

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="relative aspect-[3/4] bg-surface-muted">
        <Image src={member.image} alt={member.name} fill sizes="240px" className="object-cover object-top" />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-brand-secondary">{member.name}</h3>
        <p className="mt-1 text-sm text-ink-secondary">{member.title}</p>
      </div>
    </article>
  );
}

export function DocumentCard({ document }: { document: DocumentItem }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-line bg-surface p-5">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">{document.type}</p>
      <h3 className="mt-2 font-display text-xl text-ink">{document.title}</h3>
      {document.year ? <p className="mt-1 text-sm text-ink-muted">{document.year}</p> : null}
      {document.note ? <p className="mt-3 text-sm text-ink-secondary">{document.note}</p> : null}
      <a
        href={document.href}
        className="mt-auto pt-5 text-sm font-semibold text-brand-secondary hover:underline"
      >
        Download PDF
      </a>
    </article>
  );
}

export function DonationCard({ method }: { method: DonationMethod }) {
  return (
    <article className="rounded-lg border border-line bg-surface p-6">
      <h3 className="font-display text-xl text-ink">{method.title}</h3>
      <ul className="mt-4 space-y-2 text-ink-secondary">
        {method.details.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {method.href ? (
        <a href={method.href} className="mt-4 inline-block font-semibold text-brand-primary hover:underline">
          Open PayPal
        </a>
      ) : null}
    </article>
  );
}
