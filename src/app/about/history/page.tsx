import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Layout";
import { historyEvents } from "@/data/history";
import { media } from "@/data/media";

export const metadata: Metadata = createMetadata({
  title: "Our History",
  description: "A timeline of CDRS emergency responses in Pakistan, from the 2005 earthquake through recent floods.",
  path: "/about/history",
});

export default function HistoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="When disaster strikes, we are among the first there."
        description="CDRS has responded to national emergencies across Pakistan for two decades."
        image={media.disasterOne}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "History" },
        ]}
      />
      <Section>
        <Container className="max-w-3xl">
          <ol className="relative space-y-10 border-l border-line pl-8">
            {historyEvents.map((event) => (
              <li key={event.period + event.title} className="relative">
                <span className="absolute -left-[37px] top-1.5 size-3 rounded-full bg-brand-primary" />
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">{event.period}</p>
                <h2 className="mt-2 font-display text-2xl text-ink">{event.title}</h2>
                <p className="mt-2 text-ink-secondary">{event.detail}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>
    </>
  );
}
