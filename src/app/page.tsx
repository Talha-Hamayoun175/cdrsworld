import { HomeHero } from "@/components/sections/HomeHero";
import {
  HomeAnimals,
  HomeDisaster,
  HomeFeaturedStory,
  HomeHealthcare,
  HomeHelp,
  HomeHob,
  HomeImpact,
  HomeMission,
  HomeStories,
  HomeWater,
  HomeWork,
} from "@/components/sections/HomeSections";
import { CTASection } from "@/components/ui/CTASection";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeImpact />
      <HomeMission />
      <HomeWork />
      <HomeFeaturedStory />
      <HomeDisaster />
      <HomeHealthcare />
      <HomeWater />
      <HomeAnimals />
      <HomeHob />
      <HomeHelp />
      <HomeStories />
      <CTASection
        title="Give a little. Help a lot."
        description="Every dollar goes a long way when it becomes water, medicine, a meal, a home, or a rescue."
        primaryLabel="Donate"
        primaryHref="/donate"
        secondaryLabel="Get involved"
        secondaryHref="/get-involved"
      />
    </>
  );
}
