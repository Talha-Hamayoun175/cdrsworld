import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Layout";
import { StoryCard } from "@/components/cards/Cards";
import { stories } from "@/data/stories";

export const metadata: Metadata = createMetadata({
  title: "Stories",
  description: "Stories drawn from CDRS public program pages: floods, water, House of Blessings, and the Benji Project.",
  path: "/stories",
});

export default function StoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="News & stories"
        title="Field notes, not slogans."
        description="These stories are assembled from content already published by CDRS. They are structured so a CMS can replace this file later."
        theme="light"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Stories" },
        ]}
      />
      <Section>
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {stories.map((story) => (
              <StoryCard key={story.slug} story={story} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
