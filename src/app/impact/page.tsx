import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { ImpactCounter } from "@/components/ui/ImpactCounter";
import { homepageImpact, healthcareImpact, waterImpact, benjiImpact, disasterImpact, foodImpact } from "@/data/impact";
import { CTASection } from "@/components/ui/CTASection";
import { media } from "@/data/media";

export const metadata: Metadata = createMetadata({
  title: "Impact",
  description:
    "CDRS impact figures for humanitarian aid, healthcare, clean water, food, animal welfare, and disaster response — labeled by source page.",
  path: "/impact",
});

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Impact"
        title="Compassion you can count — without inventing a number."
        description="Homepage totals and program-page figures are shown separately so historical pages are not blended."
        image={media.community}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Impact" },
        ]}
      />
      <Section className="bg-brand-secondary-deep text-white">
        <Container>
          <SectionHeading eyebrow="Homepage snapshot" title="Latest public homepage figures" tone="dark" />
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {homepageImpact.map((metric) => (
              <ImpactCounter key={metric.id} metric={metric} />
            ))}
          </div>
        </Container>
      </Section>
      {[
        { title: "Disaster response", items: disasterImpact },
        { title: "Healthcare", items: healthcareImpact },
        { title: "Clean water", items: waterImpact },
        { title: "Food & relief", items: foodImpact },
        { title: "Animal welfare", items: benjiImpact },
      ].map((group) => (
        <Section key={group.title}>
          <Container>
            <SectionHeading title={group.title} />
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((metric) => (
                <ImpactCounter key={metric.id} metric={metric} className="text-brand-secondary-deep" />
              ))}
            </div>
          </Container>
        </Section>
      ))}
      <CTASection
        title="Help the next person we reach"
        description="Donate, volunteer, or start a fundraiser. The work is already happening."
        secondaryLabel="Get involved"
        secondaryHref="/get-involved"
      />
    </>
  );
}
