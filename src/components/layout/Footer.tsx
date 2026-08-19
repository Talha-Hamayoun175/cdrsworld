import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { footerInvolveLinks, footerOrgLinks, footerWorkLinks } from "@/data/navigation";
import { legalNotice, siteConfig } from "@/config/site";
import { animalRescueHotline, contactInformation } from "@/data/contact";

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-brand-accent">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-sm text-white/75 transition-colors hover:text-white">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const us = contactInformation[0];
  const pk = contactInformation[1];

  return (
    <footer className="bg-brand-secondary-deep text-white">
      <div className="h-1 bg-brand-accent" />

      <div className="bg-brand-secondary">
        <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-brand-accent">Get involved</p>
            <p className="mt-2 font-display text-3xl tracking-tight md:text-4xl">Give a little. Help a lot.</p>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/75 md:text-base">
              Healthcare, clean water, disaster relief, and dignity for people and animals across Pakistan.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/donate" variant="dark" size="lg">
              Donate
            </Button>
            <Button href="/get-involved" variant="light" size="lg">
              Get involved
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          </div>
        </Container>
      </div>

      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-4">
          <div className="inline-flex rounded-md bg-white px-3 py-2">
            <Logo />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
            Comprehensive Disaster Response Services is a non-profit registered in the United States and Pakistan.
          </p>
          <div className="mt-6">
            <SocialLinks variant="on-dark" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:col-span-2 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-4">
          <FooterColumn title="Our work" links={footerWorkLinks} />
          <FooterColumn title="Organization" links={footerOrgLinks} />
          <FooterColumn title="Get involved" links={footerInvolveLinks} />

          <div>
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-brand-accent">Contact</p>
            <div className="mt-4 space-y-5">
              {us ? (
                <div>
                  <p className="text-sm font-semibold text-white">{us.region}</p>
                  <p className="mt-1.5 flex gap-2 text-sm leading-relaxed text-white/70">
                    <MapPin className="mt-0.5 size-3.5 shrink-0 text-brand-accent" aria-hidden />
                    <span>
                      {us.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </span>
                  </p>
                  {us.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="mt-2 flex items-center gap-2 text-sm text-white hover:text-brand-accent"
                    >
                      <Phone className="size-3.5 text-brand-accent" aria-hidden />
                      {phone}
                    </a>
                  ))}
                </div>
              ) : null}
              {pk ? (
                <div>
                  <p className="text-sm font-semibold text-white">{pk.region}</p>
                  <p className="mt-1.5 flex gap-2 text-sm leading-relaxed text-white/70">
                    <MapPin className="mt-0.5 size-3.5 shrink-0 text-brand-accent" aria-hidden />
                    <span>
                      {pk.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </span>
                  </p>
                  {pk.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="mt-2 flex items-center gap-2 text-sm text-white hover:text-brand-accent"
                    >
                      <Phone className="size-3.5 text-brand-accent" aria-hidden />
                      {phone}
                    </a>
                  ))}
                </div>
              ) : null}
              <p className="text-sm text-white/70">
                Animal rescue
                <a
                  className="mt-1 flex items-center gap-2 font-semibold text-white hover:text-brand-accent"
                  href={`tel:${animalRescueHotline.replace(/\s/g, "")}`}
                >
                  <Phone className="size-3.5 text-brand-accent" aria-hidden />
                  {animalRescueHotline}
                </a>
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 text-sm text-white/80 hover:text-brand-accent"
              >
                <Mail className="size-3.5 text-brand-accent" aria-hidden />
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10 bg-black/20">
        <Container className="flex flex-col gap-4 py-6 lg:flex-row lg:items-start lg:justify-between">
          <p className="max-w-3xl text-xs leading-relaxed text-white/55 md:text-sm">{legalNotice}</p>
          <p className="shrink-0 text-xs text-white/50 md:text-sm">
            © {new Date().getFullYear()} CDRS. All rights reserved.
          </p>
        </Container>
      </div>
    </footer>
  );
}
