import type { Metadata } from "next";
import { EnergyTransitionSection } from "@/components/sections/EnergyTransitionSection";

export const metadata: Metadata = {
  title: "Clean Energy Scenarios",
  description:
    "Interactive electricity decarbonization trajectories built around IEA 2024 (~32%) baseline statistics.",
};

export default function EnergyPage() {
  return (
    <div className="bg-glacial pt-16 text-abyss">
      <EnergyTransitionSection />
    </div>
  );
}
