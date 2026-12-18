import type { Metadata } from "next";
import { ResearchImpactSection } from "@/components/sections/ResearchImpactSection";

export const metadata: Metadata = {
  title: "Research & Source Transparency",
  description:
    "Environmental research monographs, empirical institutional sources, and methodology inquiries.",
};

export default function ResearchPage() {
  return (
    <div className="bg-cloud pt-16 text-abyss">
      <ResearchImpactSection />
    </div>
  );
}
