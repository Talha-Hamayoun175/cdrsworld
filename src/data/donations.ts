import type { DonationMethod } from "@/types";
import { siteConfig } from "@/config/site";

export const donationMethods: DonationMethod[] = [
  {
    id: "usa-wells-fargo",
    region: "usa",
    title: "Wells Fargo (United States)",
    details: [
      "Donate to CDRS at any Wells Fargo Bank branch in the US.",
      "Account name: Comprehensive Disaster Response Services",
      "Account number: 6734874701",
    ],
  },
  {
    id: "usa-check",
    region: "usa",
    title: "Mail a check",
    details: [
      "Make checks payable to CDRS.",
      "5204 Caitlins Way",
      "Millsboro, Delaware 19966",
    ],
  },
  {
    id: "usa-zelle",
    region: "usa",
    title: "Zelle",
    details: ["Donors in the US can donate to CDRS through Zelle at toddshea@cdrsworld.org."],
  },
  {
    id: "usa-paypal",
    region: "usa",
    title: "PayPal",
    details: ["Donate via PayPal."],
    href: siteConfig.external.paypal,
  },
  {
    id: "pk-js-bank",
    region: "pakistan",
    title: "JS Bank (Pakistan)",
    details: [
      "Donate to CDRS at any JS Bank branch in Pakistan.",
      "Account name: CDRS (Comprehensive Disaster Response Services)",
      "Account number: 0000877752",
      "IBAN: PK24JSBL9530000000877752",
      "SWIFT: JSBLPKKA",
      "Branch: F8 Markaz, Islamabad",
      "Branch code: 95302",
    ],
  },
  {
    id: "pk-check",
    region: "pakistan",
    title: "Mail a cheque",
    details: [
      "Make cheques payable to CDRS.",
      "CDRS, House #27, Street 687, G-13/3",
      "Islamabad, Pakistan 44000",
    ],
  },
];

export const usaTaxNote =
  "CDRS is a tax-exempt non-profit 501(c)(3) U.S. based organization registered with the Internal Revenue Service for humanitarian relief, development, and social welfare (Federal EIN 47-3837240). Donations are tax-deductible for US taxpayers.";

export const pakistanTaxNote =
  "CDRS is a non-profit organization registered as a trust with the Government of Pakistan for humanitarian relief, development, and social welfare, certified as a trusted charity with the Pakistan Centre for Philanthropy. Donations are tax-deductible for Pakistan taxpayers.";
