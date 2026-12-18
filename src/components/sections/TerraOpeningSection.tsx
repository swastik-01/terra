"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Compass, Eye, Globe2, Layers } from "lucide-react";
import { BIOME_STATIONS, SOURCED_BASELINES } from "@/data/terra";
import type { TelemetryLayerId } from "@/types/climate";
import { usePrefersReducedMotion } from "@/hooks/useDeviceCapabilities";
import { TerraGlobeStage } from "@/components/three/TerraGlobeStage";

const LAYERS: { id: TelemetryLayerId | "all"; label: string }[] = [
  { id: "all", label: "All Systems" },
  { id: "cryosphere", label: "Cryosphere" },
  { id: "biosphere", label: "Biosphere" },
  { id: "cleangrid", label: "Clean Grid" },
];

export function TerraOpeningSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const [selectedStationId, setSelectedStationId] = useState(
    BIOME_STATIONS[0].id
  );
  const [activeLayer, setActiveLayer] = useState<TelemetryLayerId | "all">(
    "all"
  );
  const [orbitEnabled, setOrbitEnabled] = useState(false);
  const [force2DAtlas, setForce2DAtlas] = useState(false);

  const selectedStation =
    BIOME_STATIONS.find((s) => s.id === selectedStationId) ?? BIOME_STATIONS[0];

  const handleSelectLayer = (layer: TelemetryLayerId | "all") => {
    setActiveLayer(layer);
    if (layer !== "all") {
      const firstMatch = BIOME_STATIONS.find((s) => s.layer === layer);
      if (firstMatch) setSelectedStationId(firstMatch.id);
    }
  };

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".terra-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="observatory"
      ref={sectionRef}
      className="contour-grid scroll-mt-16 border-b border-abyss/15 bg-glacial px-4 pb-14 pt-22 text-abyss sm:px-8 lg:px-10 lg:pt-24"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Editorial Opening Statement + Verified Reference Strip */}
        <div className="grid grid-cols-1 gap-6 border-b border-abyss/15 pb-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="terra-reveal font-mono text-[10px] uppercase tracking-[0.24em] text-ocean">
              Earth Systems Atlas · Orbital Projection & Modeling
            </div>
            <h1 className="terra-reveal mt-3 font-serif text-4xl font-normal leading-[1.04] tracking-tight text-abyss sm:text-6xl lg:text-[4.15rem]">
              Understand our planet.{" "}
              <span className="italic text-biosphere">
                Reimagine its future.
              </span>
            </h1>
          </div>

          <div className="terra-reveal lg:col-span-5">
            <p className="text-sm leading-relaxed text-slate-muted sm:text-base">
              Inspect global empirical reference baselines alongside interactive
              illustrative scenarios across alpine headwaters, intact forest
              corridors, and subsea clean-power links.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {LAYERS.map((layer) => (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => handleSelectLayer(layer.id)}
                  aria-pressed={activeLayer === layer.id}
                  className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    activeLayer === layer.id
                      ? "border-ocean bg-ocean text-glacial"
                      : "border-abyss/20 bg-cloud text-abyss hover:border-ocean"
                  }`}
                >
                  <Layers className="h-3 w-3" />
                  <span>{layer.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive 3D Planet Stage (7 cols) + Coordinates & Station Dossier (5 cols) */}
        <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative h-[410px] w-full overflow-hidden rounded-sm border border-abyss/15 bg-[#EAF2F5] sm:h-[470px] lg:h-[510px]">
              <TerraGlobeStage
                stations={BIOME_STATIONS}
                selectedStationId={selectedStationId}
                activeLayer={activeLayer}
                orbitEnabled={orbitEnabled}
                force2DAtlas={force2DAtlas}
                reducedMotion={reducedMotion}
                onSelectStation={(id) => setSelectedStationId(id)}
              />

              {!force2DAtlas && (
                <div className="pointer-events-none absolute left-4 top-4 rounded-sm border border-abyss/15 bg-glacial/92 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-abyss">
                  {selectedStation.code} · {selectedStation.coordsLabel}
                </div>
              )}
            </div>

            {/* Globe Camera & Mode Toolbar */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-sm border border-abyss/15 bg-cloud p-2.5 sm:px-4">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setOrbitEnabled((v) => !v)}
                  aria-pressed={orbitEnabled}
                  className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                    orbitEnabled
                      ? "border-ocean bg-ocean text-glacial"
                      : "border-abyss/20 bg-glacial text-abyss hover:border-ocean"
                  }`}
                >
                  <Compass className="h-3.5 w-3.5" />
                  <span>{orbitEnabled ? "360° Orbit On" : "360° Globe Orbit"}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setForce2DAtlas((v) => !v)}
                aria-pressed={force2DAtlas}
                className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  force2DAtlas
                    ? "border-biosphere bg-biosphere text-glacial"
                    : "border-abyss/20 bg-glacial text-slate-muted hover:text-abyss"
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>
                  {force2DAtlas ? "3D Globe View" : "2D Cartographic Atlas"}
                </span>
              </button>
            </div>
          </div>

          {/* Right Coordinate Selection List + Selected Station Dossier */}
          <div className="flex flex-col justify-between rounded-sm border border-abyss/15 bg-cloud p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-abyss/15 pb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ocean">
                  STATION SELECTOR · CLICK GLOBE OR LIST
                </span>
                <Globe2 className="h-4 w-4 text-biosphere" />
              </div>

              <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
                {BIOME_STATIONS.map((st) => {
                  const selected = st.id === selectedStation.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setSelectedStationId(st.id)}
                      aria-pressed={selected}
                      className={`flex items-center justify-between rounded-sm border px-3.5 py-2.5 text-left transition-colors ${
                        selected
                          ? "border-ocean bg-abyss text-glacial"
                          : "border-abyss/10 bg-glacial text-abyss hover:border-ocean/60"
                      }`}
                    >
                      <span className="text-xs font-medium">{st.name}</span>
                      <span
                        className={`font-mono text-[9px] uppercase tracking-[0.16em] ${
                          selected ? "text-contour" : "text-slate-muted"
                        }`}
                      >
                        {st.code}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 rounded-sm border border-abyss/15 bg-glacial p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.18em]">
                <span className="text-biosphere">{selectedStation.dataKind}</span>
                <span className="text-slate-muted">
                  {selectedStation.region}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-abyss">
                {selectedStation.summary}
              </p>
              <div className="mt-3 border-t border-abyss/10 pt-2 font-mono text-[10px] text-ocean">
                {selectedStation.illustrativeIndex}
              </div>
            </div>
          </div>
        </div>

        {/* Verified Reference Indicators Bar */}
        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
          {SOURCED_BASELINES.map((item) => (
            <div
              key={item.id}
              className="rounded-sm border border-abyss/15 bg-cloud p-4"
            >
              <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-ocean">
                {item.source}
              </div>
              <div className="mt-1.5 flex items-baseline justify-between gap-3">
                <span className="text-xs font-medium text-abyss">
                  {item.label}
                </span>
                <span className="font-serif text-2xl font-medium text-biosphere tabular-nums">
                  {item.value}
                </span>
              </div>
              <div className="mt-1 font-mono text-[10px] text-slate-muted">
                {item.deltaNote}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
