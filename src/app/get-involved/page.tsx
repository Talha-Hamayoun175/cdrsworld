import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = createMetadata({
  title: "Get Involved",
  description: "Donate, volunteer, fundraise, or partner with CDRS World.",
  path: "/get-involved",
});

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        eyebrow="Get involved"
        title="There is more than one way to stand with CDRS."
        description="Give, volunteer, raise funds, or build an institutional partnership. All of it keeps programs running."
        theme="dark"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Get involved" },
        ]}
      />
      <Section id="donate">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Donate" title="Fuel the work already underway." />
          <p className="mt-4 text-lg text-ink-secondary">
            Donors in the United States and Pakistan can give by bank transfer, check, Zelle, or PayPal. Instructions are published exactly as CDRS lists them.
          </p>
          <Button href="/donate" className="mt-6">
            Go to donate
          </Button>
        </Container>
      </Section>
      <Section id="volunteer" className="bg-canvas-soft">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Volunteer" title="Take the first step." />
          <p className="mt-4 text-lg text-ink-secondary">
            If you are looking to join an organization that works tirelessly to better the lives of humans and animals with pure dedication, you can work with us. Tell us how you can help — in the field or from home.
          </p>
          <Button href="/contact" variant="outline" className="mt-6">
            Apply to volunteer
          </Button>
        </Container>
      </Section>
      <Section id="fundraise">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Fundraise" title="Start your own fundraiser." />
          <p className="mt-4 text-lg text-ink-secondary">
            If any of the causes we serve are close to your heart, you can create your own fundraiser page and share it with family, friends, and associates. This uses the Give Lively page already published by CDRS.
          </p>
          <Button href={siteConfig.external.giveLively} className="mt-6">
            Create your own fundraiser
          </Button>
        </Container>
      </Section>
      <Section id="partner" className="bg-canvas-soft">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Partner" title="Work with CDRS." />
          <p className="mt-4 text-lg text-ink-secondary">
            CDRS collaborates with medical associations, community foundations, and humanitarian partners on healthcare, logistics, water, and relief. If you represent an institution, start with a message to our team.
          </p>
          <Button href="/contact" variant="outline" className="mt-6">
            Partner with us
          </Button>
        </Container>
      </Section>
    </>
  );
}
