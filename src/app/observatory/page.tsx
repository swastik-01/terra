import type { Metadata } from "next";
import { PlanetaryAtlasSection } from "@/components/sections/PlanetaryAtlasSection";

export const metadata: Metadata = {
  title: "Atlas Maps & Telemetry Stations",
  description:
    "Explore six regional environmental monitoring corridors and animated climate transect diagrams.",
};

export default function ObservatoryPage() {
  return (
    <div className="bg-cloud pt-16 text-abyss">
      <PlanetaryAtlasSection />
    </div>
  );
}
