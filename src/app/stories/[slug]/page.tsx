import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRelatedStories, getStory, stories } from "@/data/stories";
import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { StoryCard } from "@/components/cards/Cards";
import { CTASection } from "@/components/ui/CTASection";
import { siteConfig } from "@/config/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) return {};
  return createMetadata({
    title: story.title,
    description: story.excerpt,
    path: `/stories/${story.slug}`,
    image: story.image,
  });
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();
  const related = getRelatedStories(slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: story.title,
    description: story.excerpt,
    image: story.image,
    author: { "@type": "Organization", name: siteConfig.legalName },
    publisher: { "@type": "Organization", name: siteConfig.legalName, logo: siteConfig.logo },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow={story.category}
        title={story.title}
        description={story.excerpt}
        image={story.image}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Stories", href: "/stories" },
          { label: story.title },
        ]}
      />
      <Section>
        <Container className="max-w-3xl">
          {story.content.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="mt-5 text-lg leading-relaxed text-ink-secondary">
              {paragraph}
            </p>
          ))}
        </Container>
      </Section>
      <Section className="bg-canvas-soft">
        <Container>
          <SectionHeading title="More stories" />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <StoryCard key={item.slug} story={item} />
            ))}
          </div>
        </Container>
      </Section>
      <CTASection title="Help write the next chapter" description="Support the program behind this story." />
    </>
  );
}
