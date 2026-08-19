import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { DonationCard } from "@/components/cards/Cards";
import { donationMethods, pakistanTaxNote, usaTaxNote } from "@/data/donations";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = createMetadata({
  title: "Donate",
  description:
    "Donate to CDRS from the United States or Pakistan. Wells Fargo, Zelle, PayPal, JS Bank, and mailed checks — as published by CDRS.",
  path: "/donate",
});

export default function DonatePage() {
  const usa = donationMethods.filter((method) => method.region === "usa");
  const pakistan = donationMethods.filter((method) => method.region === "pakistan");

  return (
    <>
      <PageHero
        eyebrow="Give"
        title="Make a difference."
        description="Give a little. Help a lot. Use the instructions CDRS publishes for donors in the United States and Pakistan."
        theme="dark"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Donate" },
        ]}
      />
      <Section>
        <Container>
          <SectionHeading eyebrow="Donate from USA" title="United States" description={usaTaxNote} />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {usa.map((method) => (
              <DonationCard key={method.id} method={method} />
            ))}
          </div>
        </Container>
      </Section>
      <Section className="bg-canvas-soft">
        <Container>
          <SectionHeading eyebrow="Donate from Pakistan" title="Pakistan" description={pakistanTaxNote} />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {pakistan.map((method) => (
              <DonationCard key={method.id} method={method} />
            ))}
          </div>
        </Container>
      </Section>
      <Section>
        <Container className="rounded-xl bg-brand-secondary-deep p-8 text-white md:p-12">
          <h2 className="font-display text-3xl">Start your own fundraiser</h2>
          <p className="mt-4 max-w-2xl text-white/80">
            Create a personal fundraising page and share why CDRS matters to you. This uses the same Give Lively flow published on the current CDRS website.
          </p>
          <Button href={siteConfig.external.giveLively} variant="dark" className="mt-6">
            Create your own fundraiser
          </Button>
        </Container>
      </Section>
    </>
  );
}
