import type { Project } from "@/types";
import { media } from "@/data/media";

export const projects: Project[] = [
  {
    slug: "clean-water",
    name: "CDRS Clean Water",
    category: "Water",
    summary:
      "Handpumps, solar wells, filtration systems, and reverse osmosis plants serving communities across Pakistan.",
    description:
      "A major crisis facing Pakistan is the scarcity of safe and clean drinking water in many areas of the country. CDRS water projects range from handpumps to deeper wells with electric or solar pumps, storage tanks, seep wells, gravity flow systems, filtration systems, rainwater collection, reverse osmosis plants, and the refurbishment of neglected wells. CDRS monitors, tests, maintains, and repairs its wells. These projects provide clean drinking water to people and livestock 365 days a year.",
    impact: {
      id: "water-projects",
      value: 874,
      suffix: "+",
      label: "Water projects across Pakistan",
      source: "CDRS homepage / H2O counter",
    },
    image: media.heroWaterFamily,
    imageAlt: "Children at a CDRS village water project",
    href: "/projects/clean-water",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    category: "Health",
    summary:
      "Clinics, disaster medical camps, and community healthcare for mothers, children, and neglected communities.",
    description:
      "Since 26 March 2006, CDRS has been committed to providing medical care to people of all ages and genders. Work includes disaster medical camps, non-disaster camps, and standing clinics such as the Mother & Child Health Center in Swat and CMCC Kharian.",
    impact: {
      id: "healthcare-home",
      value: 1181425,
      suffix: "+",
      label: "People provided with healthcare and medicines",
      source: "CDRS homepage",
    },
    image: media.healthcare,
    imageAlt: "CDRS healthcare staff providing medical care",
    href: "/projects/healthcare",
  },
  {
    slug: "disaster-response",
    name: "Disaster Response",
    category: "Emergency",
    summary:
      "Rapid humanitarian logistics: food, water, medicine, tents, and medical camps when disaster strikes.",
    description:
      "CDRS deploys to disaster zones as soon as possible and stays as long as needed. In the 2022 floods, teams worked across districts in all four provinces of Pakistan with partners including APPNA, delivering family food packs, bottled water, medicines, community kitchens, and medical camps.",
    impact: {
      id: "aid-home",
      value: 1123347,
      suffix: "+",
      label: "People provided with humanitarian aid",
      source: "CDRS homepage",
    },
    image: media.disasterOne,
    imageAlt: "CDRS disaster response team distributing aid",
    href: "/projects/disaster-response",
  },
  {
    slug: "house-of-blessings",
    name: "House of Blessings",
    category: "Family",
    summary:
      "A home, education, counseling, and economic opportunity for widows, single mothers, and orphans.",
    description:
      "House of Blessings provides a loving home, nutritious food, quality education, counseling, and economic opportunities to widows and orphans in need. The aim is for families to become independent, successful, and productive citizens who can eventually support other families in crisis.",
    impact: {
      id: "hob-residents",
      value: 214,
      label: "Children and mothers residing as of December 2025",
      source: "House of Blessings page",
    },
    image: media.hobChildren,
    imageAlt: "Children supported through House of Blessings",
    href: "/projects/house-of-blessings",
  },
  {
    slug: "animal-welfare",
    name: "CDRS Benji Project",
    category: "Animal welfare",
    summary:
      "Nationwide rescue, TNVR, shelter, and veterinary care for street animals — Pakistan’s first national animal ambulance fleet.",
    description:
      "The CDRS Benji Project began in January 2021. With grant support, CDRS expanded TNVR facilities, launched Pakistan’s first national animal ambulance fleet, and supported fellow rescuers. Work spans from Skardu to Karachi, with ambulances operating in five key locations.",
    impact: {
      id: "animals-home",
      value: 57215,
      suffix: "+",
      label: "Animals fed, rescued, sheltered, or provided medical care",
      source: "CDRS homepage",
    },
    image: media.benjiOutdoor,
    imageAlt: "Animals in the care of the CDRS Benji Project",
    href: "/projects/animal-welfare",
  },
  {
    slug: "food-relief",
    name: "Food & Relief",
    category: "Food",
    summary:
      "Daily cooked meals through Mari Dastarkhwan, plus ration packs and disaster food distribution.",
    description:
      "In early 2021, CDRS joined Mari Petroleum Company Limited (MPCL) to form Mari Dastarkhwan. Meals are prepared at the CDRS catering facility. A CDRS food-delivery truck distributes breakfast and dinner at designated spots across Islamabad and Rawalpindi, aligning with the Ehsaas program “Koi Bhooka Na Soye”.",
    impact: {
      id: "food-home",
      value: 1507022,
      suffix: "+",
      label: "People provided with food",
      source: "CDRS homepage",
    },
    image: media.food,
    imageAlt: "CDRS food distribution for families in need",
    href: "/projects/food-relief",
  },
  {
    slug: "construction",
    name: "Construction & Community Development",
    category: "Development",
    summary:
      "Homes, schools, a basic health unit, and community buildings for widows, children, and flood-affected families.",
    description:
      "Non-housing construction includes a basic health unit, school construction and maintenance, mosque construction, and orphanage repairs. CDRS also builds homes in non-disaster areas and flood-affected communities, including 45 houses completed with MARI by December 2025 for 2022 flood-affected families.",
    impact: {
      id: "construction-non-housing",
      value: 16392,
      label: "Beneficiaries of non-housing construction",
      source: "Construction page, December 2025",
    },
    image: media.construction,
    imageAlt: "Community construction project completed with CDRS",
    href: "/projects/construction",
  },
  {
    slug: "wipe-out-thirst",
    name: "Wipe Out Thirst",
    category: "Youth campaign",
    summary:
      "A student-led campaign, administered by CDRS, raising funds for sustainable water solutions.",
    description:
      "Wipe Out Thirst (W.O.T.) is an initiative by Armaan Sultan, a Grade 11 student at Raffles World Academy, Dubai. After a school trip to Kenya in January 2023, he launched W.O.T. to raise awareness and funds through t-shirt sales. As of June 2025, five wells have been completed. The campaign is administered by CDRS.",
    impact: {
      id: "wot-wells",
      value: 5,
      label: "Wells completed as of June 2025",
      source: "Wipe Out Thirst page",
    },
    image: media.wipeOutThirst,
    imageAlt: "Wipe Out Thirst campaign supporting clean water",
    href: "/projects/wipe-out-thirst",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(slug: string, count = 3) {
  return projects.filter((project) => project.slug !== slug).slice(0, count);
}
