import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { DocumentCard } from "@/components/cards/Cards";
import { documents } from "@/data/documents";

export const metadata: Metadata = createMetadata({
  title: "Reports & Documentation",
  description: "CDRS financial audits, letters of support, certificates, and public reports.",
  path: "/about/reports",
});

export default function ReportsPage() {
  return (
    <>
      <PageHero
        eyebrow="Trust"
        title="Reports and documentation"
        description="Public documents from the CDRS website, including audits and letters of support. Download links point to the original files."
        theme="light"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Reports" },
        ]}
      />
      <Section>
        <Container>
          <SectionHeading title="Important documents" />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {documents.map((document) => (
              <DocumentCard key={document.id} document={document} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
