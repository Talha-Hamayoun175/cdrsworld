import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Layout";
import { ContactForm } from "@/components/forms/ContactForm";
import { animalRescueHotline, contactInformation, founderEmail } from "@/data/contact";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description: "Contact CDRS in the United States or Pakistan, including the animal rescue hotline.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We are here."
        description="Reach CDRS in the United States or Pakistan. For animal rescue, use the dedicated hotline."
        theme="light"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            {contactInformation.map((office) => (
              <div key={office.region}>
                <h2 className="font-display text-2xl text-ink">{office.region}</h2>
                {office.lines.map((line) => (
                  <p key={line} className="mt-1 text-ink-secondary">
                    {line}
                  </p>
                ))}
                {office.phones.map((phone) => (
                  <p key={phone} className="mt-1">
                    <a className="font-semibold text-brand-primary hover:underline" href={`tel:${phone.replace(/\s/g, "")}`}>
                      {phone}
                    </a>
                  </p>
                ))}
              </div>
            ))}
            <div>
              <h2 className="font-display text-2xl text-ink">Animal rescue</h2>
              <p className="mt-2 text-ink-secondary">For cases regarding animal rescue, contact this hotline for a quick response:</p>
              <p className="mt-1">
                <a className="font-semibold text-brand-primary hover:underline" href={`tel:${animalRescueHotline.replace(/\s/g, "")}`}>
                  {animalRescueHotline}
                </a>
              </p>
            </div>
            <p className="text-ink-secondary">
              Founder:{" "}
              <a className="font-semibold text-brand-primary hover:underline" href={`mailto:${founderEmail}`}>
                {founderEmail}
              </a>
            </p>
          </div>
          <ContactForm />
        </Container>
      </Section>
    </>
  );
}
