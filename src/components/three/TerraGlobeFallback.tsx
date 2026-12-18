"use client";

import type { BiomeStation, TelemetryLayerId } from "@/types/climate";

interface TerraGlobeFallbackProps {
  stations: BiomeStation[];
  selectedStationId: string;
  activeLayer: TelemetryLayerId | "all";
  onSelectStation: (id: string) => void;
}

export function TerraGlobeFallback({
  stations,
  selectedStationId,
  activeLayer,
  onSelectStation,
}: TerraGlobeFallbackProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-cloud p-5 sm:p-8">
      <div className="flex items-center justify-between border-b border-abyss/15 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-muted">
        <span>2D EQUIRECTANGULAR PROJECTION · PLATE CARREE</span>
        <span className="text-ocean">6 BIOME CORRIDORS</span>
      </div>

      <svg
        viewBox="0 0 720 360"
        className="my-auto w-full"
        aria-label="2D Interactive Planetary Station Map"
      >
        <rect
          x="10"
          y="10"
          width="700"
          height="340"
          fill="#DCEAF0"
          stroke="#0D242C"
          strokeOpacity="0.2"
        />

        {/* Meridians & Parallels */}
        {[120, 240, 360, 480, 600].map((x) => (
          <line
            key={x}
            x1={x}
            y1="10"
            x2={x}
            y2="350"
            stroke="#0D242C"
            strokeOpacity="0.08"
          />
        ))}
        {[90, 180, 270].map((y) => (
          <line
            key={y}
            x1="10"
            y1={y}
            x2="710"
            y2={y}
            stroke="#0D242C"
            strokeOpacity="0.08"
          />
        ))}

        {/* Simplified Continental Silhouettes */}
        <path
          d="M 80 75 L 200 68 L 220 140 L 165 185 L 110 155 Z"
          fill="#158058"
          fillOpacity="0.25"
          stroke="#158058"
        />
        <path
          d="M 205 190 L 258 196 L 240 305 L 195 275 Z"
          fill="#158058"
          fillOpacity="0.25"
          stroke="#158058"
        />
        <path
          d="M 335 72 L 420 68 L 410 132 L 345 128 Z"
          fill="#158058"
          fillOpacity="0.25"
          stroke="#158058"
        />
        <path
          d="M 340 145 L 430 145 L 420 268 L 365 268 Z"
          fill="#158058"
          fillOpacity="0.25"
          stroke="#158058"
        />
        <path
          d="M 435 66 L 620 74 L 590 190 L 455 170 Z"
          fill="#158058"
          fillOpacity="0.25"
          stroke="#158058"
        />
        <path
          d="M 548 228 L 622 225 L 615 280 L 545 275 Z"
          fill="#158058"
          fillOpacity="0.25"
          stroke="#158058"
        />

        {/* Station Pins */}
        {stations.map((st) => {
          const px = 10 + ((st.lon + 180) / 360) * 700;
          const py = 10 + ((90 - st.lat) / 180) * 340;
          const selected = st.id === selectedStationId;
          const dimmed = activeLayer !== "all" && st.layer !== activeLayer;

          return (
            <g
              key={st.id}
              onClick={() => onSelectStation(st.id)}
              style={{ cursor: "pointer", opacity: dimmed ? 0.35 : 1 }}
            >
              {selected && (
                <circle
                  cx={px}
                  cy={py}
                  r={14}
                  fill="#0F5E9C"
                  fillOpacity="0.18"
                  stroke="#0F5E9C"
                />
              )}
              <circle
                cx={px}
                cy={py}
                r={selected ? 6.5 : 4.5}
                fill={selected ? "#0F5E9C" : "#158058"}
                stroke="#F7F9F8"
                strokeWidth="1.5"
              />
              <text
                x={px + 9}
                y={py + 4}
                fontSize="10"
                fontFamily="monospace"
                fill="#0D242C"
                fontWeight={selected ? "700" : "400"}
              >
                {st.code}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-muted">
        SELECT ANY COORDINATE MARKER FOR BIOME SIMULATION BRIEFING
      </div>
    </div>
  );
}
