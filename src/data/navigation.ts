import type { NavigationItem, SocialLink } from "@/types";
import { siteConfig } from "@/config/site";

export const primaryNavigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Our mission",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about", description: "A non-profit registered in the United States and Pakistan." },
      { label: "Our History", href: "/about/history", description: "From the 2005 earthquake through recent floods." },
      { label: "Our Founder", href: "/about/founder", description: "Todd Shea, and the disaster work that became CDRS." },
      { label: "Our Team", href: "/about/team", description: "Leadership, operations, House of Blessings, and Benji Project teams." },
      { label: "Our Ambassadors", href: "/about/ambassadors", description: "Voices who advocate for children, women, widows, and orphans." },
      { label: "Reports & Documentation", href: "/about/reports", description: "Audits, letters of support, certificates, and public reports." },
    ],
  },
  {
    label: "Our work",
    href: "/projects",
    children: [
      { label: "Disaster response", href: "/projects/disaster-response", description: "Food, water, medicine, tents, and medical camps when disaster strikes." },
      { label: "Healthcare", href: "/projects/healthcare", description: "Clinics, disaster medical camps, and community care." },
      { label: "Clean water", href: "/projects/clean-water", description: "Handpumps, solar wells, filtration, and reverse osmosis plants." },
      { label: "Animal welfare", href: "/projects/animal-welfare", description: "Rescue, TNVR, shelter, and Pakistan’s first national animal ambulance fleet." },
      { label: "House of Blessings", href: "/projects/house-of-blessings", description: "A home, education, and a path forward for widows, mothers, and children." },
      { label: "Food & Relief", href: "/projects/food-relief", description: "Daily cooked meals, ration packs, and disaster food distribution." },
      { label: "Construction", href: "/projects/construction", description: "Homes, schools, and community buildings for families in crisis." },
      { label: "Wipe Out Thirst", href: "/projects/wipe-out-thirst", description: "A student-led campaign for sustainable water solutions." },
    ],
  },
  {
    label: "How you can help",
    href: "/get-involved",
    children: [
      { label: "Donate", href: "/donate", description: "Give from the United States or Pakistan." },
      { label: "Volunteer", href: "/get-involved#volunteer", description: "Join work that treats people and animals with the same seriousness." },
      { label: "Fundraise", href: "/get-involved#fundraise", description: "Launch a Give Lively page and share a cause you already believe in." },
      { label: "Partner With Us", href: "/get-involved#partner", description: "Institutions, clinics, and community groups working alongside CDRS." },
    ],
  },
  { label: "Stories", href: "/stories" },
  { label: "Get involved", href: "/get-involved" },
];

export const featuredWorkHrefs = [
  "/projects/disaster-response",
  "/projects/healthcare",
  "/projects/clean-water",
  "/projects/animal-welfare",
  "/projects/house-of-blessings",
] as const;

export const socialLinks: SocialLink[] = [
  { label: "Instagram", href: siteConfig.social.instagram },
  { label: "Facebook", href: siteConfig.social.facebook },
  { label: "X", href: siteConfig.social.twitter },
  { label: "LinkedIn", href: siteConfig.social.linkedin },
  { label: "YouTube", href: siteConfig.social.youtube },
];

export const footerWorkLinks: NavigationItem[] = [
  { label: "Disaster response", href: "/projects/disaster-response" },
  { label: "Healthcare", href: "/projects/healthcare" },
  { label: "Clean water", href: "/projects/clean-water" },
  { label: "Animal welfare", href: "/projects/animal-welfare" },
  { label: "House of Blessings", href: "/projects/house-of-blessings" },
];

export const footerOrgLinks: NavigationItem[] = [
  { label: "Our mission", href: "/about" },
  { label: "Our team", href: "/about/team" },
  { label: "Reports", href: "/about/reports" },
  { label: "Stories", href: "/stories" },
  { label: "Impact", href: "/impact" },
  { label: "Contact", href: "/contact" },
];

export const footerInvolveLinks: NavigationItem[] = [
  { label: "Donate", href: "/donate" },
  { label: "Volunteer", href: "/get-involved#volunteer" },
  { label: "Fundraise", href: "/get-involved#fundraise" },
  { label: "Partner With Us", href: "/get-involved#partner" },
];
