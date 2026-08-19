import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, getRelatedProjects, projects } from "@/data/projects";
import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/ui/CTASection";
import { Gallery } from "@/components/ui/Gallery";
import { ImpactCounter } from "@/components/ui/ImpactCounter";
import { ProjectCard } from "@/components/cards/Cards";
import { waterPackages, healthcareBreakdown, constructionFacts, hobPrograms } from "@/data/programs";
import {
  benjiImpact,
  constructionImpact,
  disasterImpact,
  foodImpact,
  healthcareImpact,
  hobImpact,
  waterImpact,
} from "@/data/impact";
import { media } from "@/data/media";
import { siteConfig } from "@/config/site";
import type { ImpactMetric } from "@/types";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return createMetadata({
    title: project.name,
    description: project.summary,
    path: `/projects/${project.slug}`,
    image: project.image,
  });
}

function metricsFor(slug: string): ImpactMetric[] {
  switch (slug) {
    case "clean-water":
      return waterImpact;
    case "healthcare":
      return healthcareImpact;
    case "disaster-response":
      return disasterImpact;
    case "house-of-blessings":
      return hobImpact;
    case "animal-welfare":
      return benjiImpact;
    case "food-relief":
      return foodImpact;
    case "construction":
      return constructionImpact;
    default:
      return [];
  }
}

function galleryFor(slug: string) {
  const sets: Record<string, { src: string; alt: string }[]> = {
    "clean-water": [
      { src: media.heroWaterPot, alt: "A girl beside a CDRS water tap and clay pot" },
      { src: media.heroWaterFamily, alt: "Children at a CDRS water project sign" },
      { src: media.heroWaterTap, alt: "A child drinking from a CDRS water pipe" },
    ],
    "disaster-response": [
      { src: media.disasterOne, alt: "CDRS disaster response" },
      { src: media.disasterTwo, alt: "Flood relief operations" },
      { src: media.disasterThree, alt: "Aid distribution" },
    ],
    "house-of-blessings": [
      { src: media.hobChildren, alt: "House of Blessings children" },
      { src: media.hobPortrait, alt: "House of Blessings resident" },
      { src: media.volunteer, alt: "Community support" },
    ],
    "animal-welfare": [
      { src: media.benjiOutdoor, alt: "Benji outdoor facility" },
      { src: media.benjiCare, alt: "Veterinary care" },
      { src: media.community, alt: "Community and animals" },
    ],
  };
  return sets[slug] ?? [
    { src: media.community, alt: "CDRS program photography" },
    { src: media.mission, alt: "CDRS field work" },
  ];
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const metrics = metricsFor(slug);
  const related = getRelatedProjects(slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: project.name,
    description: project.summary,
    url: `${siteConfig.url}/projects/${project.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow={project.category}
        title={project.name}
        description={project.summary}
        image={project.image}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Our work", href: "/projects" },
          { label: project.name },
        ]}
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Overview" title={project.name} />
            <p className="mt-6 text-lg leading-relaxed text-ink-secondary">{project.description}</p>
            {slug === "wipe-out-thirst" ? (
              <p className="mt-6 text-ink-secondary">
                Wipe Out Thirst is administered by CDRS, a tax-exempt 501(c)(3) organization (Federal EIN 47-3837240), also registered as a trust in Pakistan and certified by the Pakistan Centre for Philanthropy.
              </p>
            ) : null}
            {slug === "animal-welfare" ? (
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={siteConfig.external.benji}>Visit the CDRS Benji website</Button>
                <Button href={siteConfig.external.benjiShop} variant="outline">
                  The Benji Shop
                </Button>
              </div>
            ) : null}
            {slug === "food-relief" ? (
              <p className="mt-6 text-ink-secondary">
                Every day there are 300 breakfast servings and 300 dinner servings, prepared at the CDRS catering facility and delivered by a CDRS truck across Islamabad and Rawalpindi.
              </p>
            ) : null}
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-lg border border-line bg-surface p-6">
              <p className="text-sm font-semibold text-ink">How to help this program</p>
              <p className="mt-2 text-ink-secondary">
                Donate generally, or ask us to designate your gift. Water projects also have published 2026 package costs.
              </p>
              <Button href="/donate" className="mt-5">
                Donate
              </Button>
            </div>
          </aside>
        </Container>
      </Section>
      {metrics.length > 0 ? (
        <Section className="bg-brand-secondary-deep text-white">
          <Container>
            <SectionHeading eyebrow="Impact" title="Labeled figures from this program’s public page" tone="dark" />
            <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {metrics.map((metric) => (
                <ImpactCounter key={metric.id} metric={metric} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
      {slug === "healthcare" ? (
        <Section className="bg-canvas-soft">
          <Container>
            <SectionHeading title="Published healthcare breakdown" />
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {healthcareBreakdown.map((row) => (
                <li key={row.label} className="flex justify-between gap-4 rounded-md border border-line bg-surface px-4 py-3">
                  <span className="text-ink-secondary">{row.label}</span>
                  <span className="font-semibold text-ink">{row.value}</span>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}
      {slug === "clean-water" ? (
        <Section>
          <Container>
            <SectionHeading
              eyebrow="2026 packages"
              title="Sponsor a clean drinking water project"
              description="Prices and beneficiary estimates are taken from the CDRS H2O page. Solar add-ons are listed where published."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {waterPackages.map((item) => (
                <article key={item.name} className="rounded-lg border border-line bg-surface p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">{item.category}</p>
                  <h3 className="mt-2 font-display text-2xl">{item.name}</h3>
                  <p className="mt-2 text-ink-secondary">{item.description}</p>
                  <p className="mt-3 text-sm text-ink-muted">Estimated beneficiaries: {item.beneficiaries}</p>
                  <p className="mt-4 font-display text-3xl text-brand-secondary">{item.priceUsd}</p>
                  {item.solarAddOn ? <p className="mt-1 text-sm text-ink-muted">{item.solarAddOn}</p> : null}
                </article>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
      {slug === "construction" ? (
        <Section className="bg-canvas-soft">
          <Container className="max-w-3xl">
            <SectionHeading title="Construction record (December 2025 figures)" />
            <ul className="mt-8 space-y-4">
              {constructionFacts.map((fact) => (
                <li key={fact} className="text-lg leading-relaxed text-ink-secondary">
                  {fact}
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}
      {slug === "house-of-blessings" ? (
        <Section>
          <Container>
            <SectionHeading title="What we do at House of Blessings" />
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {hobPrograms.map((program) => (
                <article key={program.title} className="rounded-lg border border-line bg-surface p-5">
                  <h3 className="font-semibold text-ink">{program.title}</h3>
                  <p className="mt-2 text-ink-secondary">{program.detail}</p>
                </article>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
      <Section className="bg-canvas-soft">
        <Container>
          <SectionHeading title="Gallery" />
          <div className="mt-8">
            <Gallery images={galleryFor(slug)} />
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <SectionHeading title="Related programs" />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </Container>
      </Section>
      <CTASection
        title={`Support ${project.name}`}
        description="Your gift becomes logistics, care, and follow-through — not a slogan."
        primaryHref="/donate"
        secondaryLabel="All programs"
        secondaryHref="/projects"
      />
    </>
  );
}
