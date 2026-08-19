import type { WaterPackage } from "@/types";

export const waterPackages: WaterPackage[] = [
  {
    name: "Reverse Osmosis Plant 1",
    category: "RO plants",
    description: "5,000 gallons per day. Two large plastic tanks, 250-foot deep borehole well.",
    beneficiaries: "5,000+ people",
    priceUsd: "$6,157",
    solarAddOn: "Add solar: $4,400",
  },
  {
    name: "Reverse Osmosis Plant 2",
    category: "RO plants",
    description: "5,000 gallons per day. Two large plastic tanks for an existing borehole well.",
    beneficiaries: "5,000+ people",
    priceUsd: "$5,015",
    solarAddOn: "Add solar: $4,400",
  },
  {
    name: "Reverse Osmosis Plant 3",
    category: "RO plants",
    description: "3,000 gallons per day. Two large plastic tanks, 250-foot deep borehole well.",
    beneficiaries: "3,000+ people",
    priceUsd: "$2,978",
    solarAddOn: "Add solar: $2,600",
  },
  {
    name: "Reverse Osmosis Plant 4",
    category: "RO plants",
    description: "3,000 gallons per day. Two large plastic tanks for an existing borehole well.",
    beneficiaries: "5,000+ people",
    priceUsd: "$1,837",
    solarAddOn: "Add solar: $2,600",
  },
  {
    name: "Water Filtration Plant 1",
    category: "Filtration",
    description: "5,000 gallons per day. Two large plastic tanks and borehole well.",
    beneficiaries: "3,000+ people",
    priceUsd: "$2,639",
  },
  {
    name: "Water Filtration Plant 2",
    category: "Filtration",
    description: "5,000 gallons per day. Two large plastic tanks for an existing borehole well.",
    beneficiaries: "5,000+ people",
    priceUsd: "$1,510",
  },
  {
    name: "Borehole 1",
    category: "Borehole",
    description: "Solar water pump with 1 large concrete tank. Machine-drilled deep well.",
    beneficiaries: "5,000+ people and livestock",
    priceUsd: "$3,050",
  },
  {
    name: "Borehole 2",
    category: "Borehole",
    description: "Water pump with 1 large concrete tank.",
    beneficiaries: "5,000+ people and livestock",
    priceUsd: "$2,274",
  },
  {
    name: "Well",
    category: "Hand-dug well",
    description: "Pump with 1 large concrete tank.",
    beneficiaries: "3,000+ people and livestock",
    priceUsd: "$1,790",
  },
  {
    name: "Community handpump",
    category: "Handpump",
    description: "Cost depends on depth, geographical area, and terrain.",
    beneficiaries: "800+ people and livestock",
    priceUsd: "$367–$1,595",
  },
  {
    name: "Gravity flow system",
    category: "Gravity flow",
    description: "Gravity flow system with 3,000 feet of pipeline.",
    beneficiaries: "800+ people",
    priceUsd: "$1,500",
  },
];

export const healthcareBreakdown = [
  { label: "Male patients 15 and older", value: "210,928 facilities" },
  { label: "Female patients 15 and older", value: "374,838 facilities" },
  { label: "Male children 14 and under", value: "288,986 facilities" },
  { label: "Female children 14 and under", value: "265,669 facilities" },
  { label: "AJK earthquake patients", value: "420,211" },
  { label: "Flood relief patients", value: "225,977" },
  { label: "IDP rehabilitation patients", value: "157,017" },
  { label: "Shangla patients", value: "1,002" },
  { label: "MCHC Swat clinic", value: "153,837 patients" },
  { label: "CMCC Kharian clinic", value: "131,705 patients" },
];

export const constructionFacts = [
  "Non-housing construction: 1 basic health unit, 13 school construction and maintenance projects, 1 mosque construction, and 2 repair and maintenance projects at orphanages — 17 projects serving 16,392 people.",
  "Homes in non-disaster areas: 235 families / 1,880 people.",
  "Flood-affected housing projects with MARI, APPNE, and HUM Trust: 3 projects supporting 105 families / 840 people.",
  "For 2022 flood-affected families, 45 houses were completed in collaboration with MARI by December 2025.",
];

export const hobPrograms = [
  {
    title: "Vocational training for widows",
    detail:
      "Baking, tailoring, computer use, crafts, and other skills so widows can find work or start businesses.",
  },
  {
    title: "School education for orphans",
    detail: "Teaching and support so children can build a foundation for their future.",
  },
  {
    title: "Quran education",
    detail: "Classes covering Quran recitation, understanding, memorization, and Arabic language.",
  },
  {
    title: "Skill-building activities",
    detail: "Shelter for mothers and children with regular skills-building activities.",
  },
  {
    title: "Family home structure",
    detail: "Homes where children without parents and widows who are single mothers can live with care and safety.",
  },
  {
    title: "Grief counseling",
    detail: "Support for people dealing with loss or abuse, helping them understand their feelings and recover.",
  },
  {
    title: "Career counseling",
    detail: "Guidance on strengths, schooling, jobs, and planning for the future.",
  },
];
