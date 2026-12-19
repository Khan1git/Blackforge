import { CtaBand } from "@/components/sections/CtaBand";
import { Hero } from "@/components/sections/Hero";
import { HomeCapabilities } from "@/components/sections/HomeCapabilities";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { SelectedWork } from "@/components/sections/SelectedWork";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeCapabilities />
      <SelectedWork />
      <ReviewsSection />
      <CtaBand />
    </>
  );
}
