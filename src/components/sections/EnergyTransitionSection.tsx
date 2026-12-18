"use client";

import { useMemo, useState } from "react";
import { ENERGY_SCENARIOS } from "@/data/terra";

const YEARS = ["2024", "2030", "2035", "2040", "2045", "2050"];

export function EnergyTransitionSection() {
  const [scenarioId, setScenarioId] = useState(ENERGY_SCENARIOS[1].id);
  const [gridInvestment, setGridInvestment] = useState(65); // 0..100 illustrative weight
  const [habitatProtect, setHabitatProtect] = useState(55); // 0..100 illustrative weight

  const scenario =
    ENERGY_SCENARIOS.find((s) => s.id === scenarioId) ?? ENERGY_SCENARIOS[1];

  const adjustedCurve = useMemo(() => {
    const boost = ((gridInvestment - 50) * 0.14 + (habitatProtect - 50) * 0.06);
    return scenario.trajectoryCurve.map((val, idx) => {
      if (idx === 0) return 32; // Lock 2024 origin to IEA sourced ~32% global share
      return Math.min(98, Math.max(28, Math.round(val + boost * (idx / 5))));
    });
  }, [scenario, gridInvestment, habitatProtect]);

  const pointsString = useMemo(() => {
    return adjustedCurve
      .map((val, idx) => {
        const x = 60 + idx * 104;
        const y = 250 - (val / 100) * 190;
        return `${x},${y}`;
      })
      .join(" ");
  }, [adjustedCurve]);

  const areaString = useMemo(() => {
    return `60,250 ${pointsString} 580,250`;
  }, [pointsString]);

  const final2050Share = adjustedCurve[adjustedCurve.length - 1];

  return (
    <section
      id="energy"
      className="contour-grid scroll-mt-16 border-b border-abyss/15 bg-glacial px-4 py-20 text-abyss sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 border-b border-abyss/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-ocean">
              Chapter 03 · Clean Energy & Scenario Lab
            </div>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-tight text-abyss sm:text-5xl">
              Decarbonization pathways from{" "}
              <span className="italic text-biosphere">
                a verified baseline.
              </span>
            </h2>
          </div>

          <div className="rounded-sm border border-biosphere/30 bg-cloud px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-biosphere">
            2024 Origin: ~32% Global Renewables (IEA) · 2025–2050 Illustrative Model
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Scenario Curve Visualization (7 cols) */}
          <div className="rounded-sm border border-abyss/15 bg-cloud p-5 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-muted">
              <span>{scenario.name}</span>
              <span className="text-ocean tabular-nums">
                2050 ILLUSTRATIVE TARGET: {final2050Share}% CLEAN POWER
              </span>
            </div>

            <svg
              viewBox="0 0 640 290"
              className="mt-6 w-full"
              aria-label="Clean Electricity Pathway Chart from 2024 IEA Baseline"
            >
              {[25, 50, 75, 100].map((pct) => {
                const y = 250 - (pct / 100) * 190;
                return (
                  <g key={pct}>
                    <line
                      x1="60"
                      y1={y}
                      x2="590"
                      y2={y}
                      stroke="#0D242C"
                      strokeOpacity="0.1"
                    />
                    <text
                      x="20"
                      y={y + 4}
                      fontSize="10"
                      fontFamily="monospace"
                      fill="#4B656E"
                    >
                      {pct}%
                    </text>
                  </g>
                );
              })}

              <polygon points={areaString} fill="#158058" fillOpacity="0.16" />
              <polyline
                points={pointsString}
                fill="none"
                stroke="#0F5E9C"
                strokeWidth="3"
              />

              {adjustedCurve.map((val, idx) => {
                const x = 60 + idx * 104;
                const y = 250 - (val / 100) * 190;
                return (
                  <g key={YEARS[idx]}>
                    <circle
                      cx={x}
                      cy={y}
                      r={idx === 0 ? 5.5 : 4.5}
                      fill={idx === 0 ? "#158058" : "#0F5E9C"}
                    />
                    <text
                      x={x - 10}
                      y={y - 11}
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight="700"
                      fill="#0D242C"
                    >
                      {val}%
                    </text>
                    <text
                      x={x - 14}
                      y="274"
                      fontSize="10"
                      fontFamily="monospace"
                      fill="#4B656E"
                    >
                      {YEARS[idx]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Scenario Controls & Sliders (5 cols) */}
          <div className="flex flex-col justify-between rounded-sm border border-abyss/15 bg-cloud p-6 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-muted">
                  PATHWAY SCENARIO PRESETS
                </div>
                <div className="mt-3 space-y-2">
                  {ENERGY_SCENARIOS.map((sc) => {
                    const active = sc.id === scenario.id;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => setScenarioId(sc.id)}
                        aria-pressed={active}
                        className={`block w-full rounded-sm border px-4 py-3 text-left transition-colors ${
                          active
                            ? "border-ocean bg-abyss text-glacial"
                            : "border-abyss/15 bg-glacial text-abyss hover:border-ocean"
                        }`}
                      >
                        <div className="text-xs font-medium">{sc.name}</div>
                        <div
                          className={`mt-1 font-mono text-[9px] uppercase tracking-[0.16em] ${
                            active ? "text-contour" : "text-slate-muted"
                          }`}
                        >
                          {sc.tag}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-slate-muted">
                  <label htmlFor="grid-slider">HVDC & Storage Buildout</label>
                  <span className="text-ocean tabular-nums">
                    {gridInvestment}%
                  </span>
                </div>
                <input
                  id="grid-slider"
                  type="range"
                  min={20}
                  max={100}
                  value={gridInvestment}
                  onChange={(e) => setGridInvestment(Number(e.target.value))}
                  className="mt-2 w-full accent-[#0F5E9C]"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-slate-muted">
                  <label htmlFor="habitat-slider">
                    Watershed & Forest Protection
                  </label>
                  <span className="text-biosphere tabular-nums">
                    {habitatProtect}%
                  </span>
                </div>
                <input
                  id="habitat-slider"
                  type="range"
                  min={20}
                  max={100}
                  value={habitatProtect}
                  onChange={(e) => setHabitatProtect(Number(e.target.value))}
                  className="mt-2 w-full accent-[#158058]"
                />
              </div>
            </div>

            <p className="mt-6 border-t border-abyss/15 pt-4 text-xs leading-relaxed text-slate-muted">
              {scenario.narrative}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
