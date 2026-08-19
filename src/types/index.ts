export type SocialLink = {
  label: string;
  href: string;
};

export type NavigationItem = {
  label: string;
  href: string;
  description?: string;
  children?: NavigationItem[];
};

export type ImpactMetric = {
  id: string;
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  source: string;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  impact?: ImpactMetric;
  image: string;
  imageAlt: string;
  href: string;
};

export type TeamMember = {
  name: string;
  title: string;
  category: "leadership" | "operations" | "house-of-blessings" | "benji";
  image: string;
};

export type DocumentItem = {
  id: string;
  type: string;
  title: string;
  year?: string;
  href: string;
  note?: string;
};

export type Story = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  imageAlt: string;
  dateLabel?: string;
  content: string[];
};

export type DonationMethod = {
  id: string;
  region: "usa" | "pakistan";
  title: string;
  details: string[];
  href?: string;
};

export type ContactInformation = {
  region: string;
  lines: string[];
  phones: string[];
};

export type WaterPackage = {
  name: string;
  category: string;
  description: string;
  beneficiaries: string;
  priceUsd: string;
  solarAddOn?: string;
};

export type HistoryEvent = {
  period: string;
  title: string;
  detail: string;
};
