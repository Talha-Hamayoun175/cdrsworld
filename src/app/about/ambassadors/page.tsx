import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Layout";
import { ambassadors } from "@/data/people";

export const metadata: Metadata = createMetadata({
  title: "Our Ambassadors",
  description: "CDRS ambassadors who advocate for children, women, widows, and orphans.",
  path: "/about/ambassadors",
});

export default function AmbassadorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Ambassadors"
        title="Voices who carry the work further."
        theme="light"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Ambassadors" },
        ]}
      />
      <Section>
        <Container className="grid gap-8 lg:grid-cols-2">
          {ambassadors.map((person) => (
            <article key={person.name} className="rounded-lg border border-line bg-surface p-8">
              <h2 className="font-display text-3xl text-ink">{person.name}</h2>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.12em] text-brand-primary">{person.role}</p>
              {person.quote ? (
                <blockquote className="mt-6 text-lg leading-relaxed text-ink-secondary">“{person.quote}”</blockquote>
              ) : (
                <p className="mt-6 text-lg leading-relaxed text-ink-secondary">{person.bio}</p>
              )}
            </article>
          ))}
        </Container>
      </Section>
    </>
  );
}
