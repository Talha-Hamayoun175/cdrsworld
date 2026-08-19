import type { TeamMember } from "@/types";

const photo = (id: string, ext: "jpg" | "png" = "jpg") =>
  `https://static.wixstatic.com/media/${id}~mv2.${ext}`;

export const team: TeamMember[] = [
  {
    name: "Timothy Todd Shea",
    title: "Founder, CDRS",
    category: "leadership",
    image: photo("b77582_9136ebe45b4041cebf373e5db7b4a955", "png"),
  },
  {
    name: "Salman Rafique",
    title: "CEO",
    category: "leadership",
    image: photo("b77582_aaee98b49e6d4fd08d1c0e7976b21d98"),
  },
  {
    name: "Zafar Iqbal",
    title: "Chairman",
    category: "leadership",
    image: photo("b77582_d4d88b963b1e44f69756b0ab3e6d4cd1"),
  },
  {
    name: "Dr. Khalil A. Khan",
    title: "Country Director",
    category: "leadership",
    image: photo("b77582_cd75fd99e30a4d129693b3ccce3d4f17"),
  },
  {
    name: "Aam Azam",
    title: "President, Friends of CDRS USA & Europe",
    category: "leadership",
    image: photo("b77582_e1bc36b1de9942f1b3c44ce418d929bd"),
  },
  {
    name: "Ayaz Ali",
    title: "Director Finance",
    category: "operations",
    image: photo("b77582_b562ffc8673540c097e1de084f1b3a2b"),
  },
  {
    name: "Junaid Nazir",
    title: "Director Operations",
    category: "operations",
    image: photo("b77582_bb01c9915ce9434eaf04e722f808b9d7"),
  },
  {
    name: "Abaid ur Rahman Zafar",
    title: "Senior Director Operations",
    category: "operations",
    image: photo("b77582_b1c25090b5bc4367bfa2e4d8bf13957f"),
  },
  {
    name: "Inam Mughal",
    title: "Director Operations",
    category: "operations",
    image: photo("b77582_1d59282e586049139877eb4698ac743e"),
  },
  {
    name: "Ahssan Iqbal",
    title: "Admin & Finance Officer",
    category: "operations",
    image: photo("b77582_21aba3ce55bb4c929845f1cc1b9da229"),
  },
  {
    name: "Fozia Tahira",
    title: "Director HOB",
    category: "house-of-blessings",
    image: photo("b77582_350158c9741c4d62807d64580c76d576"),
  },
  {
    name: "Asifa",
    title: "Manager HOB Morgah, Rawalpindi",
    category: "house-of-blessings",
    image: photo("b77582_de610165b5e346eb9e9ffa43bc981f74"),
  },
  {
    name: "Hajra Latif",
    title: "HOB Assistant Manager",
    category: "house-of-blessings",
    image: photo("b77582_22928e399c5a44398218dd529ff7f7a7"),
  },
  {
    name: "Sarah Jahangir",
    title: "Director, CDRS Benji Project",
    category: "benji",
    image: photo("b77582_d47c411b0dff4d70b170347ff1365c19", "png"),
  },
  {
    name: "Dr. QuratulAin Shafqat",
    title: "Director Veterinary Services",
    category: "benji",
    image: photo("b77582_b09313f70b5c4f73918004552d80bd6f"),
  },
  {
    name: "Sheema Khan",
    title: "Shelter Manager, Karachi",
    category: "benji",
    image: photo("b77582_099e60e5fccb4773b6e46b33bd81a92c"),
  },
];

export const teamCategories: { id: TeamMember["category"]; label: string }[] = [
  { id: "leadership", label: "Leadership" },
  { id: "operations", label: "Operations" },
  { id: "house-of-blessings", label: "House of Blessings" },
  { id: "benji", label: "Benji Project" },
];
