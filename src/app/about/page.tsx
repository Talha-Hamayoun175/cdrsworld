import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import { aboutStatement, missionStatement } from "@/config/site";
import { objectives } from "@/data/history";
import { media } from "@/data/media";
import { ImageWithOverlay } from "@/components/ui/ImageWithOverlay";
import { CTASection } from "@/components/ui/CTASection";

export const metadata: Metadata = createMetadata({
  title: "About CDRS",
  description:
    "Comprehensive Disaster Response Services is a non-profit registered in the United States and Pakistan, serving people and animals through healthcare, water, relief, and social welfare.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Restoring hope."
        description="CDRS is a humanitarian organization that answers real needs — in disasters and in the long work that follows."
        image={media.community}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Who we are" title="A non-profit registered in the United States and Pakistan." />
            <p className="mt-6 text-lg leading-relaxed text-ink-secondary">{aboutStatement}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/about/history" variant="outline">
                Our history
              </Button>
              <Button href="/about/founder" variant="outline">
                Our founder
              </Button>
              <Button href="/about/team" variant="outline">
                Our team
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl lg:col-span-5">
            <ImageWithOverlay src={media.volunteer} alt="CDRS team members in the field" overlay="none" className="h-full" />
          </div>
        </Container>
      </Section>
      <Section className="bg-canvas-soft">
        <Container>
          <SectionHeading eyebrow="Our mission" title="What we exist to do." />
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-secondary">{missionStatement}</p>
        </Container>
      </Section>
      <Section>
        <Container>
          <SectionHeading eyebrow="Our objectives" title="Nine commitments that shape the work." />
          <ol className="mt-10 grid gap-6 md:grid-cols-2">
            {objectives.map((item, index) => (
              <li key={item} className="rounded-lg border border-line bg-surface p-6">
                <p className="font-display text-3xl text-brand-primary">{index + 1}</p>
                <p className="mt-3 text-ink-secondary">{item}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>
      <CTASection
        title="Take the first step."
        description="If you want to join an organization that works tirelessly for people and animals, you can volunteer, partner, or give."
        primaryLabel="Get involved"
        primaryHref="/get-involved"
        secondaryLabel="Donate"
        secondaryHref="/donate"
      />
    </>
  );
}
