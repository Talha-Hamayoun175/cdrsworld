import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { TeamCard } from "@/components/cards/Cards";
import { team, teamCategories } from "@/data/team";

export const metadata: Metadata = createMetadata({
  title: "Our Team",
  description: "Meet the CDRS leadership, operations, House of Blessings, and Benji Project teams.",
  path: "/about/team",
});

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="People"
        title="Our team"
        description="The people who run CDRS programs in Pakistan and connect supporters in the United States and Europe."
        theme="light"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Team" },
        ]}
      />
      {teamCategories.map((category) => {
        const members = team.filter((member) => member.category === category.id);
        return (
          <Section key={category.id} className="pt-8">
            <Container>
              <SectionHeading title={category.label} />
              <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {members.map((member) => (
                  <TeamCard key={member.name} member={member} />
                ))}
              </div>
            </Container>
          </Section>
        );
      })}
    </>
  );
}
