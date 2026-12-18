"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { BIOME_STATIONS } from "@/data/terra";
import { usePrefersReducedMotion } from "@/hooks/useDeviceCapabilities";

export function PlanetaryAtlasSection() {
  const [activeId, setActiveId] = useState(BIOME_STATIONS[1].id);
  const reducedMotion = usePrefersReducedMotion();

  const active =
    BIOME_STATIONS.find((s) => s.id === activeId) ?? BIOME_STATIONS[0];

  return (
    <section
      id="atlas"
      className="scroll-mt-16 border-b border-abyss/15 bg-cloud px-4 py-20 text-abyss sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 border-b border-abyss/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-biosphere">
              Chapter 02 · Animated Flux Corridors
            </div>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-tight text-abyss sm:text-5xl">
              Regional transects &{" "}
              <span className="italic text-ocean">clean grid routes.</span>
            </h2>
          </div>

          <Link
            href="/observatory"
            className="inline-flex items-center gap-2 rounded-sm border border-abyss px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-abyss transition-colors hover:bg-abyss hover:text-glacial"
          >
            <span>Open Observatory Directory</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Animated Topographic Flow SVG (7 cols) */}
          <div className="flex flex-col justify-between rounded-sm border border-abyss/15 bg-glacial p-5 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-muted">
              <span>TRANSECT VECTOR FLOW MAP // ILLUSTRATIVE SCHEMATIC</span>
              <span className="text-ocean">{active.coordsLabel}</span>
            </div>

            <svg
              viewBox="0 0 680 340"
              className="my-6 w-full"
              aria-label="Animated Regional Climate Corridor Flow Map"
            >
              {/* Subtle topographic elevation contours */}
              {[50, 95, 145, 200, 255].map((r, i) => (
                <ellipse
                  key={r}
                  cx="340"
                  cy="170"
                  rx={r * 1.25}
                  ry={r * 0.55}
                  fill="none"
                  stroke="#0D242C"
                  strokeOpacity={0.07 + i * 0.01}
                  strokeWidth="1"
                />
              ))}

              {/* Animated Flux Curves between key zones */}
              <motion.path
                d="M 110 190 Q 250 75 415 95 T 575 130"
                fill="none"
                stroke="#0F5E9C"
                strokeWidth="2.2"
                strokeDasharray="8 6"
                animate={reducedMotion ? undefined : { strokeDashoffset: -56 }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
              />
              <motion.path
                d="M 165 240 Q 315 265 480 185"
                fill="none"
                stroke="#158058"
                strokeWidth="2"
                strokeDasharray="6 6"
                animate={reducedMotion ? undefined : { strokeDashoffset: -48 }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "linear" }}
              />

              {BIOME_STATIONS.map((st) => {
                const x = 60 + ((st.lon + 180) / 360) * 560;
                const y = 40 + ((90 - st.lat) / 180) * 260;
                const isSelected = st.id === active.id;

                return (
                  <g
                    key={st.id}
                    onClick={() => setActiveId(st.id)}
                    style={{ cursor: "pointer" }}
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r={isSelected ? 13 : 8}
                      fill={isSelected ? "#0F5E9C" : "#158058"}
                      fillOpacity={isSelected ? 0.2 : 0.12}
                    />
                    <circle
                      cx={x}
                      cy={y}
                      r={isSelected ? 5.5 : 4}
                      fill={isSelected ? "#0F5E9C" : "#158058"}
                    />
                    <text
                      x={x + 10}
                      y={y + 4}
                      fontSize="10"
                      fontFamily="monospace"
                      fill="#0D242C"
                      fontWeight={isSelected ? "700" : "400"}
                    >
                      {st.code}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="flex flex-wrap gap-2 border-t border-abyss/15 pt-4">
              {BIOME_STATIONS.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setActiveId(st.id)}
                  className={`rounded-sm border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    st.id === active.id
                      ? "border-ocean bg-ocean text-glacial"
                      : "border-abyss/15 bg-cloud text-abyss hover:border-ocean"
                  }`}
                >
                  {st.code} · {st.region}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Zone Environmental Plate Card (5 cols) */}
          <div className="flex flex-col justify-between rounded-sm border border-abyss/15 bg-glacial lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-abyss/15 bg-cloud">
              <Image
                src={active.image}
                alt={`${active.name} environmental studio representation`}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                loading="eager"
                className="object-cover"
              />
              <div className="absolute left-3 top-3 rounded-sm bg-glacial/92 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-abyss">
                {active.dataKind}
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ocean">
                {active.code} · {active.region}
              </div>
              <h3 className="mt-2 font-serif text-2xl font-normal text-abyss sm:text-3xl">
                {active.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                {active.mechanism}
              </p>

              <div className="mt-5 border-t border-abyss/15 pt-4 font-mono text-[10px] text-biosphere">
                {active.illustrativeIndex}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
