import type { Story } from "@/types";
import { media } from "@/data/media";

export const stories: Story[] = [
  {
    slug: "floods-2022",
    title: "When the floods came, CDRS teams were already moving",
    excerpt:
      "In 2022, CDRS disaster response teams worked in flood-affected districts across all four provinces of Pakistan.",
    category: "Disaster response",
    image: media.disasterTwo,
    imageAlt: "CDRS flood relief work in Pakistan",
    dateLabel: "2022",
    content: [
      "In response to unprecedented floods that severely impacted more than 30 million people across Pakistan, CDRS disaster response teams carried out relief missions in 26 districts across all four provinces.",
      "CDRS worked with APPNA from mid-July delivering family food packs, bottled water, and medicines in remote areas of Balochistan, Chitral, and Taunsa Sharif in Dera Ghazi Khan, then expanded into Sindh with core teams, CDRS Youth volunteers, and partner organizations.",
      "Teams established or supported community kitchens and medical camps, and distributed food packs, cooked food, bottled water, baby products, hygiene products, clothing, and tents.",
      "130,637 people were served in the floods of 2022, according to the CDRS Disaster Logistics page.",
    ],
  },
  {
    slug: "kashaf-house-of-blessings",
    title: "Kashaf’s story at House of Blessings",
    excerpt:
      "House of Blessings is built so widows, single mothers, and children can recover dignity, education, and a path forward.",
    category: "House of Blessings",
    image: media.hobPortrait,
    imageAlt: "House of Blessings residents supported by CDRS",
    content: [
      "House of Blessings provides a loving home, nutritious food, quality education, counseling, and economic opportunities to widows and orphans in need.",
      "The main concept is to give deserving families the opportunity to become independent, successful, and productive citizens who can eventually help support other families in crisis.",
      "As of December 2025, 214 children and mothers were residing across House of Blessings homes established in Islamabad (2019), Karachi (2022), and Bani Gala (2024).",
      "CDRS has shared Kashaf’s story as part of the House of Blessings project gallery. The new site preserves that narrative space without inventing details beyond the published program.",
    ],
  },
  {
    slug: "clean-water-changes-a-community",
    title: "Access to clean water can change an entire community",
    excerpt:
      "CDRS water projects — from handpumps to reverse osmosis plants — are monitored, tested, and repaired so they keep working.",
    category: "Clean water",
    image: media.heroWaterTap,
    imageAlt: "A child drinking from a CDRS water project",
    content: [
      "A major crisis facing Pakistan is the scarcity of safe and clean drinking water in many areas of the country.",
      "CDRS currently reports 874+ water projects operating in poor and remote communities, from handpumps to solar pumps, storage tanks, gravity flow systems, filtration, reverse osmosis plants, and refurbished wells.",
      "These projects provide clean drinking water to people and livestock 365 days a year. The H2O page records 992,628 people and 496,314 livestock given access to clean water nationwide.",
      "Families and supporters can also sponsor a project in honor of a loved one using published 2026 package costs.",
    ],
  },
  {
    slug: "benji-for-the-voiceless",
    title: "Benji Project: care for animals who cannot ask for it",
    excerpt:
      "Since 2021, CDRS Benji has built TNVR capacity, shelters, and Pakistan’s first national animal ambulance fleet.",
    category: "Animal welfare",
    image: media.benjiCare,
    imageAlt: "Veterinary care through the CDRS Benji Project",
    dateLabel: "2021–present",
    content: [
      "The CDRS Benji Project came into being in January 2021 when a large grant allowed the team to take animal welfare work to the next level.",
      "With that support, CDRS set up larger TNVR facilities, Pakistan’s first national animal ambulance fleet, and assistance for fellow rescuers who work every day with limited means.",
      "Work spans nationwide from Skardu to Islamabad, and from Lahore to Karachi. Ambulances operate in five key locations so animals in need can be reached.",
      "Published Benji figures include 9,993 dogs vaccinated for rabies, 6,343 dogs and cats spayed and neutered, 4 shelters, 900+ animals in shelters, and 25,000 animals fed.",
    ],
  },
];

export function getStory(slug: string) {
  return stories.find((story) => story.slug === slug);
}

export function getRelatedStories(slug: string, count = 3) {
  return stories.filter((story) => story.slug !== slug).slice(0, count);
}
