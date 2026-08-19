import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { ProjectCard } from "@/components/cards/Cards";
import { projects } from "@/data/projects";
import { media } from "@/data/media";

export const metadata: Metadata = createMetadata({
  title: "Our Work",
  description:
    "Explore CDRS programs: clean water, healthcare, disaster response, House of Blessings, animal welfare, food relief, and construction.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Programs that last after the cameras leave."
        description="In addition to emergency relief during or after disasters, CDRS runs long-term health, water, education, women’s empowerment, and animal welfare programs."
        image={media.waterWide}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Our work" },
        ]}
      />
      <Section>
        <Container>
          <SectionHeading title="All projects" />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
