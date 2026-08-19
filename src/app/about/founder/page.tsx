import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Layout";
import { founder } from "@/data/people";
import { media } from "@/data/media";
import { ImageWithOverlay } from "@/components/ui/ImageWithOverlay";

export const metadata: Metadata = createMetadata({
  title: "Our Founder — Todd Shea",
  description:
    "Todd Shea founded Comprehensive Disaster Response Services after years of disaster response, from 9/11 and Hurricane Katrina to Pakistan’s 2005 earthquake.",
  path: "/about/founder",
});

export default function FounderPage() {
  return (
    <>
      <PageHero
        eyebrow="Founder"
        title={`${founder.name}`}
        description={founder.eyebrow}
        theme="light"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Founder" },
        ]}
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl lg:col-span-5">
            <ImageWithOverlay src={media.founder} alt="Todd Shea, founder of CDRS" overlay="none" className="h-full" />
          </div>
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-ink-secondary">{founder.intro}</p>
            {founder.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="mt-5 leading-relaxed text-ink-secondary">
                {paragraph}
              </p>
            ))}
            <p className="mt-8 font-semibold text-ink">
              Contact Todd Shea:{" "}
              <a className="text-brand-primary hover:underline" href={`mailto:${founder.email}`}>
                {founder.email}
              </a>
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
