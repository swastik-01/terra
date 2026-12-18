"use client";

import { Component, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import type { BiomeStation, TelemetryLayerId } from "@/types/climate";
import { useWebGLSupport } from "@/hooks/useDeviceCapabilities";
import { TerraGlobeFallback } from "./TerraGlobeFallback";

const TerraGlobeScene = dynamic(() => import("./TerraGlobeScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-cloud font-mono text-[10px] uppercase tracking-[0.24em] text-slate-muted">
      INITIALIZING PLANETARY PROJECTION // WEBGL
    </div>
  ),
});

interface BoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

class WebGLErrorBoundary extends Component<BoundaryProps, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface TerraGlobeStageProps {
  stations: BiomeStation[];
  selectedStationId: string;
  activeLayer: TelemetryLayerId | "all";
  orbitEnabled: boolean;
  force2DAtlas: boolean;
  reducedMotion: boolean;
  onSelectStation: (id: string) => void;
}

export function TerraGlobeStage({
  stations,
  selectedStationId,
  activeLayer,
  orbitEnabled,
  force2DAtlas,
  reducedMotion,
  onSelectStation,
}: TerraGlobeStageProps) {
  const webglSupported = useWebGLSupport();
  const [contextLost, setContextLost] = useState(false);

  const fallback = (
    <TerraGlobeFallback
      stations={stations}
      selectedStationId={selectedStationId}
      activeLayer={activeLayer}
      onSelectStation={onSelectStation}
    />
  );

  if (force2DAtlas || !webglSupported || contextLost) {
    return fallback;
  }

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <TerraGlobeScene
        stations={stations}
        selectedStationId={selectedStationId}
        activeLayer={activeLayer}
        orbitEnabled={orbitEnabled}
        reducedMotion={reducedMotion}
        onSelectStation={onSelectStation}
        onContextLost={() => setContextLost(true)}
      />
    </WebGLErrorBoundary>
  );
}
