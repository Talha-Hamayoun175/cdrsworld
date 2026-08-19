import Link from "next/link";
import { ArrowRight, ArrowUpRight, Droplets, HandHeart, HeartHandshake, Landmark, PawPrint, Stethoscope, UtensilsCrossed, Users } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { ImageWithOverlay } from "@/components/ui/ImageWithOverlay";
import { ImpactCounter } from "@/components/ui/ImpactCounter";
import { Button } from "@/components/ui/Button";
import { ProjectCard, StoryCard } from "@/components/cards/Cards";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { homepageImpact, benjiImpact } from "@/data/impact";
import { featuredWorkHrefs } from "@/data/navigation";
import { projects } from "@/data/projects";
import { stories } from "@/data/stories";
import { media } from "@/data/media";
import { missionStatement, siteConfig } from "@/config/site";
import { formatNumber } from "@/lib/utils";

const impactIcons = {
  aid: HeartHandshake,
  healthcare: Stethoscope,
  food: UtensilsCrossed,
  water: Droplets,
  animals: PawPrint,
};

export function HomeImpact() {
  const [featured, ...rest] = homepageImpact;
  if (!featured) return null;

  return (
    <section className="bg-canvas">
      <Container className="py-16 md:py-24">
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.22em] text-brand-primary">Impact</p>
              <h2 className="mt-3 font-display text-3xl tracking-tight text-ink md:text-5xl">Compassion, counted.</h2>
              <p className="mt-4 text-lg font-medium leading-relaxed text-ink-secondary">
                A public snapshot of people, communities, and animals CDRS has reached — labeled, not inflated.
              </p>
            </div>
            <Link
              href="/impact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-secondary transition-transform hover:translate-x-0.5"
            >
              See all impact
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </Reveal>

        <Reveal className="mt-12 rounded-xl bg-brand-secondary-deep p-8 text-white md:p-12" delay={0.08}>
          <ImpactCounter metric={featured} size="xl" tone="dark" />
        </Reveal>

        <Stagger className="mt-6 grid gap-px overflow-hidden rounded-xl bg-line sm:grid-cols-2 xl:grid-cols-4">
          {rest.map((metric) => {
            const Icon = impactIcons[metric.id as keyof typeof impactIcons];
            return (
              <StaggerItem key={metric.id} className="bg-surface p-6 md:p-8">
                {Icon ? <Icon className="mb-5 size-5 text-brand-primary" strokeWidth={1.6} aria-hidden /> : null}
                <ImpactCounter metric={metric} size="lg" tone="light" />
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}

export function HomeMission() {
  return (
    <Section className="relative overflow-hidden bg-canvas">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-0 size-80 rounded-full bg-brand-accent/12 blur-3xl"
      />
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="relative lg:col-span-5">
          <div className="absolute -right-5 top-12 hidden h-[calc(100%-3rem)] w-5 rounded-r-xl bg-brand-accent lg:block" aria-hidden />
          <div className="group relative z-10 overflow-hidden rounded-xl">
            <div className="relative aspect-4/5">
              <ImageWithOverlay
                src={media.mission}
                alt="CDRS field work with a community in Pakistan"
                overlay="none"
                className="h-full"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-brand-secondary-deep/90 to-transparent p-5 md:p-6">
              <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-brand-accent">
                Registered in the US & Pakistan
              </p>
              <p className="mt-1 text-sm font-medium text-white/85">A 501(c)(3) humanitarian organization</p>
            </div>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.1}>
          <SectionHeading eyebrow="Our mission" title="Compassion that becomes action." />
          <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-ink-secondary">{missionStatement}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {["Healthcare", "Clean water", "Disaster relief", "People and animals"].map((item) => (
              <li
                key={item}
                className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-semibold text-brand-secondary"
              >
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="/about">
              Our mission
              <ArrowRight className="size-4" aria-hidden />
            </Button>
            <Button href="/about/history" variant="outline">
              Our history
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

export function HomeWork() {
  const featured = featuredWorkHrefs
    .map((href) => projects.find((project) => project.href === href))
    .filter((project): project is (typeof projects)[number] => Boolean(project));
  const [primary, secondary, ...restFeatured] = featured;
  const more = projects.filter((project) => !featured.some((entry) => entry.slug === project.slug));
  const remaining = [...restFeatured, ...more];

  return (
    <Section className="bg-canvas-soft">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Our work"
              title="Explore our CDRS programs"
              description="Disaster response, healthcare, clean water, animal welfare, and House of Blessings — plus food, construction, and youth water campaigns."
            />
            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-secondary transition-transform hover:translate-x-0.5"
            >
              See all programs
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </Reveal>

        {primary && secondary ? (
          <Stagger className="mt-12 grid gap-6 lg:grid-cols-2">
            <StaggerItem>
              <ProjectCard project={primary} variant="featured" />
            </StaggerItem>
            <StaggerItem>
              <ProjectCard project={secondary} variant="featured" />
            </StaggerItem>
          </Stagger>
        ) : null}

        {remaining.length ? (
          <Stagger className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {remaining.map((project) => (
              <StaggerItem key={project.slug}>
                <ProjectCard project={project} variant="compact" />
              </StaggerItem>
            ))}
          </Stagger>
        ) : null}
      </Container>
    </Section>
  );
}

export function HomeFeaturedStory() {
  const story = stories[0];
  if (!story) return null;
  return (
    <Section className="bg-canvas">
      <Container className="grid items-center gap-12 lg:grid-cols-12">
        <Reveal className="group relative aspect-[4/3] overflow-hidden rounded-xl lg:col-span-7">
          <ImageWithOverlay src={story.image} alt={story.imageAlt} overlay="none" className="h-full transition-transform duration-700 group-hover:scale-105" />
        </Reveal>
        <Reveal className="lg:col-span-5" delay={0.12}>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">Stories</p>
          <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">{story.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-secondary">{story.excerpt}</p>
          <p className="mt-6 font-display text-4xl text-brand-secondary">130,637</p>
          <p className="mt-1 text-sm text-ink-muted">People served in the floods of 2022</p>
          <Button href={`/stories/${story.slug}`} variant="outline" className="mt-8">
            Read the story
          </Button>
        </Reveal>
      </Container>
    </Section>
  );
}

export function HomeDisaster() {
  return (
    <section className="group relative min-h-[560px] overflow-hidden text-white">
      <ImageWithOverlay
        src={media.disasterThree}
        alt="CDRS disaster response in the field"
        overlay="strong"
        className="absolute inset-0 min-h-[560px] transition-transform duration-700 group-hover:scale-105"
      />
      <Container className="relative py-28">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-accent">Disaster response</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl md:text-5xl">In times of need, we go first and we stay.</h2>
          <p className="mt-5 max-w-xl text-lg text-white/85">
            Relief is logistics with a human face: food packs, medical camps, tents, water, and teams on the ground across
            Pakistan’s hardest days.
          </p>
          <Button href="/projects/disaster-response" variant="dark" className="mt-8">
            Disaster response
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}

export function HomeHealthcare() {
  return (
    <Section className="bg-canvas">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            eyebrow="Healthcare"
            title="Clinics and camps that keep treating people"
            description="From the Mother & Child Health Center in Swat to disaster medical camps since 2006, healthcare is a core CDRS commitment."
          />
          <Button href="/projects/healthcare" variant="outline" className="mt-8">
            Healthcare
          </Button>
        </Reveal>
        <Stagger className="grid gap-8 sm:grid-cols-2">
          <StaggerItem>
            <ImpactCounter
              metric={{
                id: "hc-home",
                value: 1181425,
                suffix: "+",
                label: "People provided with healthcare and medicines",
                source: "Homepage",
              }}
              className="text-brand-secondary-deep"
            />
          </StaggerItem>
          <StaggerItem>
            <ImpactCounter
              metric={{
                id: "hc-page",
                value: 1140421,
                label: "All-time patients recorded on the healthcare page",
                source: "Healthcare page",
              }}
              className="text-brand-secondary-deep"
            />
          </StaggerItem>
        </Stagger>
      </Container>
    </Section>
  );
}

export function HomeWater() {
  return (
    <section className="group relative overflow-hidden text-white">
      <ImageWithOverlay
        src={media.heroWaterTap}
        alt="A child drinking from a CDRS water tap"
        overlay="strong"
        className="absolute inset-0 min-h-[560px] transition-transform duration-700 group-hover:scale-105"
      />
      <Container className="relative py-28">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-accent">Clean water</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl md:text-5xl">
            Access to clean water can change an entire community.
          </h2>
        </Reveal>
        <Stagger className="mt-10 grid max-w-3xl gap-8 sm:grid-cols-2">
          <StaggerItem>
            <ImpactCounter
              metric={{
                id: "w1",
                value: 874,
                suffix: "+",
                label: "Water projects across Pakistan",
                source: "Homepage",
              }}
            />
          </StaggerItem>
          <StaggerItem>
            <ImpactCounter
              metric={{
                id: "w2",
                value: 992628,
                label: "People given access to clean water nationwide",
                source: "H2O page",
              }}
            />
          </StaggerItem>
        </Stagger>
        <Reveal delay={0.1}>
          <Button href="/projects/clean-water" variant="dark" className="mt-10">
            Clean water
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}

export function HomeAnimals() {
  const facts = benjiImpact.filter(
    (metric) => metric.id === "rabies" || metric.id === "tnvr" || metric.id === "shelters",
  );

  return (
    <Section className="relative overflow-hidden bg-canvas">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-24 size-72 rounded-full bg-brand-primary/10 blur-3xl"
      />
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative lg:col-span-6">
          <div className="absolute -inset-x-3 -bottom-3 top-8 hidden rounded-xl bg-brand-accent lg:block" aria-hidden />
          <div className="group relative z-10 overflow-hidden rounded-xl">
            <div className="relative aspect-4/5 md:aspect-4/3">
              <ImageWithOverlay
                src={media.benjiCare}
                alt="Veterinary care at the CDRS Benji Project"
                overlay="none"
                className="h-full"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-brand-secondary-deep/90 to-transparent p-5 md:p-6">
              <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-brand-accent">
                CDRS Benji Project
              </p>
              <p className="mt-1 text-sm text-white/85">Pakistan’s first national animal ambulance fleet</p>
            </div>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-6" delay={0.1}>
          <SectionHeading
            eyebrow="Animal welfare"
            title="The Benji Project cares for animals who cannot ask for help."
            description="TNVR, shelter, feeding, and Pakistan’s first national animal ambulance fleet — a humanitarian welfare program, not a pet shop."
          />
          <dl className="mt-8 grid gap-5 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.id} className="border-t border-line pt-4">
                <dt className="font-display text-3xl text-brand-secondary">
                  {formatNumber(fact.value)}
                  {fact.suffix}
                </dt>
                <dd className="mt-1 text-sm leading-snug text-ink-muted">{fact.label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="/projects/animal-welfare">
              Animal welfare
              <ArrowRight className="size-4" aria-hidden />
            </Button>
            <a
              href={siteConfig.external.benji}
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary transition-transform hover:translate-x-0.5"
            >
              Visit cdrsbenji.org
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

export function HomeHob() {
  return (
    <Section className="bg-surface-muted">
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5 lg:pr-6">
          <SectionHeading
            eyebrow="House of Blessings"
            title="A home, an education, and a way forward."
            description="For widows, single mothers, and children: shelter, school, counseling, and skills — so families can recover dignity and independence."
          />
          <p className="mt-6 text-sm leading-relaxed text-ink-muted">
            Homes in Islamabad (2019), Karachi (2022), and Bani Gala (2024).
          </p>
          <Button href="/projects/house-of-blessings" className="mt-8">
            House of Blessings
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </Reveal>
        <Reveal className="relative lg:col-span-7" delay={0.1}>
          <div className="absolute -left-4 top-10 hidden h-[calc(100%-2.5rem)] w-24 rounded-xl bg-brand-accent lg:block" aria-hidden />
          <div className="group relative z-10 overflow-hidden rounded-xl">
            <div className="relative aspect-5/4">
              <ImageWithOverlay
                src={media.hobChildren}
                alt="Children at CDRS House of Blessings"
                overlay="none"
                className="h-full"
              />
            </div>
          </div>
          <div className="relative z-10 mx-4 -mt-14 max-w-sm rounded-xl bg-brand-secondary-deep p-6 text-white shadow-overlay md:mx-8 md:p-7">
            <p className="font-display text-5xl tracking-tight">214</p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Children and mothers residing as of December 2025
            </p>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

const actions = [
  {
    title: "Donate",
    href: "/donate",
    icon: HeartHandshake,
    text: "Give from the United States or Pakistan. Every method on our donate page is taken from CDRS’s public instructions.",
  },
  {
    title: "Volunteer",
    href: "/get-involved#volunteer",
    icon: Users,
    text: "Join an organization that works for people and animals with the same seriousness.",
  },
  {
    title: "Fundraise",
    href: "/get-involved#fundraise",
    icon: HandHeart,
    text: "Launch a personal fundraising page through Give Lively and share a cause you already believe in.",
  },
  {
    title: "Partner",
    href: "/get-involved#partner",
    icon: Landmark,
    text: "Institutions, clinics, and community groups work with CDRS on logistics, healthcare, water, and relief.",
  },
];

export function HomeHelp() {
  const [donate, ...rest] = actions;
  if (!donate) return null;

  return (
    <Section className="relative overflow-hidden bg-canvas">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-16 size-72 rounded-full bg-brand-accent/15 blur-3xl"
      />
      <Container>
        <Reveal>
          <SectionHeading eyebrow="How you can help" title="There is a place for you in this work." />
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Link
              href={donate.href}
              className="group relative flex h-full min-h-80 flex-col justify-between overflow-hidden rounded-xl bg-brand-secondary-deep p-8 text-white md:p-10"
            >
              <div className="absolute -right-10 -top-10 size-40 rounded-full bg-brand-accent/15 blur-2xl transition-transform duration-500 group-hover:scale-125" />
              <div>
                <span className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-brand-accent">01</span>
                <span className="mt-6 inline-flex size-14 items-center justify-center rounded-full bg-brand-accent text-brand-accent-ink transition-transform duration-300 group-hover:scale-110">
                  <donate.icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-3xl tracking-tight md:text-4xl">{donate.title}</h3>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-white/75">{donate.text}</p>
              </div>
              <span className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-brand-accent transition-transform duration-300 group-hover:translate-x-1">
                Go to donate
                <ArrowRight className="size-4" aria-hidden />
              </span>
            </Link>
          </Reveal>
          <Stagger className="grid gap-4 lg:col-span-7">
            {rest.map((action, index) => (
              <StaggerItem key={action.title}>
                <Link
                  href={action.href}
                  className="group flex h-full items-start gap-5 rounded-xl bg-surface p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift md:p-7"
                >
                  <span className="pt-1 text-[0.6875rem] font-bold tabular-nums tracking-[0.16em] text-ink-muted">
                    0{index + 2}
                  </span>
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-accent text-brand-accent-ink transition-transform duration-300 group-hover:scale-110">
                    <action.icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-2xl text-ink">{action.title}</h3>
                      <ArrowRight
                        className="size-4 shrink-0 text-brand-secondary opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                        aria-hidden
                      />
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary md:text-base">{action.text}</p>
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}

export function HomeStories() {
  const [featured, ...rest] = stories.slice(0, 3);
  if (!featured) return null;

  return (
    <Section className="bg-canvas-soft">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Stories" title="What the work looks like, up close." />
            <Link
              href="/stories"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-secondary transition-transform hover:translate-x-0.5"
            >
              All stories
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:grid-rows-2">
          <Reveal className="h-full lg:col-span-7 lg:row-span-2">
            <StoryCard story={featured} variant="featured" />
          </Reveal>
          {rest.map((story, index) => (
            <Reveal key={story.slug} className="h-full lg:col-span-5" delay={0.08 * (index + 1)}>
              <StoryCard story={story} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
