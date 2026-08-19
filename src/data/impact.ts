import type { ImpactMetric } from "@/types";

/**
 * Homepage snapshot from cdrsworld.org (audited August 2026).
 * Do not merge with older /projects counters.
 */
export const homepageImpact: ImpactMetric[] = [
  {
    id: "aid",
    value: 1123347,
    suffix: "+",
    label: "People provided with humanitarian aid",
    source: "CDRS homepage",
  },
  {
    id: "healthcare",
    value: 1181425,
    suffix: "+",
    label: "People provided with healthcare and medicines",
    source: "CDRS homepage",
  },
  {
    id: "food",
    value: 1507022,
    suffix: "+",
    label: "People provided with food",
    source: "CDRS homepage",
  },
  {
    id: "water",
    value: 874,
    suffix: "+",
    label: "Clean drinking water projects across Pakistan",
    source: "CDRS homepage",
  },
  {
    id: "animals",
    value: 57215,
    suffix: "+",
    label: "Animals fed, rescued, sheltered, or provided medical care",
    source: "CDRS homepage",
  },
];

export const disasterImpact: ImpactMetric[] = [
  {
    id: "disaster-aid",
    value: 1123347,
    suffix: "+",
    label: "People provided with humanitarian aid",
    source: "CDRS Disaster Logistics page",
  },
  {
    id: "flood-2022",
    value: 130637,
    label: "People served in the floods of 2022",
    source: "CDRS Disaster Logistics page",
  },
  {
    id: "farm-animals",
    value: 28515,
    label: "Farm animals helped in floods and other disasters",
    source: "CDRS Disaster Logistics page",
  },
];

export const healthcareImpact: ImpactMetric[] = [
  {
    id: "patients-all",
    value: 1140421,
    label: "Patients treated by CDRS healthcare initiatives (all time)",
    source: "CDRS Healthcare page",
  },
  {
    id: "disaster-camps",
    value: 804207,
    label: "Patients treated in disaster medical camps, 2006–2025",
    source: "CDRS Healthcare page",
  },
  {
    id: "non-disaster-camps",
    value: 50672,
    label: "Patients treated in non-disaster medical camps, 2006–2024",
    source: "CDRS Healthcare page",
  },
  {
    id: "adults",
    value: 585766,
    label: "Patients treated, 15 years and over",
    source: "CDRS Healthcare page",
  },
  {
    id: "children",
    value: 554655,
    label: "Patients treated under 14 years of age",
    source: "CDRS Healthcare page",
  },
];

export const waterImpact: ImpactMetric[] = [
  {
    id: "projects",
    value: 874,
    suffix: "+",
    label: "Clean drinking water projects across Pakistan",
    source: "CDRS H2O page counter",
  },
  {
    id: "people-water",
    value: 992628,
    label: "People given access to clean water nationwide",
    source: "CDRS H2O page",
  },
  {
    id: "livestock-water",
    value: 496314,
    label: "Livestock and animals given access to clean water nationwide",
    source: "CDRS H2O page",
  },
];

export const benjiImpact: ImpactMetric[] = [
  {
    id: "rabies",
    value: 9993,
    label: "Dogs vaccinated for rabies",
    source: "CDRS Benji Project page",
  },
  {
    id: "tnvr",
    value: 6343,
    label: "Dogs and cats spayed and neutered",
    source: "CDRS Benji Project page",
  },
  {
    id: "fed",
    value: 25000,
    label: "Animals fed across Pakistan",
    source: "CDRS Benji Project page",
  },
  {
    id: "shelters",
    value: 4,
    label: "Benji Project animal shelters nationwide",
    source: "CDRS Benji Project page",
  },
  {
    id: "in-shelter",
    value: 900,
    suffix: "+",
    label: "Animals in our shelters",
    source: "CDRS Benji Project page",
  },
];

export const hobImpact: ImpactMetric[] = [
  {
    id: "residents",
    value: 214,
    label: "Children and mothers residing as of December 2025",
    source: "House of Blessings page",
  },
  {
    id: "clothing",
    value: 8316,
    label: "Clothing and shoes provided for children",
    source: "House of Blessings page",
  },
  {
    id: "school-supplies",
    value: 6173,
    label: "School supplies and computers provided",
    source: "House of Blessings page",
  },
];

export const foodImpact: ImpactMetric[] = [
  {
    id: "breakfast",
    value: 511746,
    label: "People served breakfast",
    source: "Mari Dastarkhwan page",
  },
  {
    id: "dinner",
    value: 624856,
    label: "People served dinner",
    source: "Mari Dastarkhwan page",
  },
  {
    id: "iftar",
    value: 90710,
    label: "People served iftar, 2021–2025",
    source: "Mari Dastarkhwan page",
  },
  {
    id: "rations",
    value: 29400,
    label: "Ration packs distributed",
    source: "Mari Dastarkhwan page",
  },
  {
    id: "disaster-food",
    value: 18800,
    label: "People served in disasters",
    source: "Mari Dastarkhwan page",
  },
];

export const constructionImpact: ImpactMetric[] = [
  {
    id: "non-housing",
    value: 16392,
    label: "Beneficiaries of non-housing construction projects",
    source: "Construction page (December 2025 figures)",
  },
  {
    id: "homes-non-disaster",
    value: 1880,
    label: "Beneficiaries of homes built in non-disaster areas",
    source: "Construction page (December 2025 figures)",
  },
  {
    id: "homes-flood",
    value: 840,
    label: "Beneficiaries of homes for flood-affected families",
    source: "Construction page (December 2025 figures)",
  },
];
