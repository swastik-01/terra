import { TerraOpeningSection } from "@/components/sections/TerraOpeningSection";
import { PlanetaryAtlasSection } from "@/components/sections/PlanetaryAtlasSection";
import { EnergyTransitionSection } from "@/components/sections/EnergyTransitionSection";
import { ResearchImpactSection } from "@/components/sections/ResearchImpactSection";

export default function HomePage() {
  return (
    <>
      <TerraOpeningSection />
      <PlanetaryAtlasSection />
      <EnergyTransitionSection />
      <ResearchImpactSection />
    </>
  );
}
