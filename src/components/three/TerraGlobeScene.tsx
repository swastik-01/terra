"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { BiomeStation, TelemetryLayerId } from "@/types/climate";
import {
  createProceduralEarthTexture,
  latLonToVector3,
} from "@/lib/three/earthTexture";

interface TerraGlobeSceneProps {
  stations: BiomeStation[];
  selectedStationId: string;
  activeLayer: TelemetryLayerId | "all";
  orbitEnabled: boolean;
  reducedMotion: boolean;
  onSelectStation: (id: string) => void;
  onContextLost: () => void;
}

const ATMOSPHERE_VERT = `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const ATMOSPHERE_FRAG = `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    float rim = 1.0 - max(0.0, dot(normalize(vNormal), normalize(vViewPos)));
    float glow = pow(rim, 3.0) * 0.55;
    gl_FragColor = vec4(0.12, 0.55, 0.88, glow);
  }
`;

function GlobeEnvironment() {
  const gl = useThree((s) => s.gl);
  const [envTex, setEnvTex] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color("#E5EEF2");

    const sunGeo = new THREE.PlaneGeometry(14, 14);
    const sunMat = new THREE.MeshBasicMaterial({
      color: "#FFFFFF",
      side: THREE.DoubleSide,
    });
    const sunCard = new THREE.Mesh(sunGeo, sunMat);
    sunCard.position.set(7, 6, 7);
    sunCard.lookAt(0, 0, 0);
    envScene.add(sunCard);

    const target = pmrem.fromScene(envScene, 0.05);
    const raf = requestAnimationFrame(() => setEnvTex(target.texture));

    return () => {
      cancelAnimationFrame(raf);
      setEnvTex(null);
      target.dispose();
      sunGeo.dispose();
      sunMat.dispose();
      pmrem.dispose();
    };
  }, [gl]);

  return envTex ? <primitive object={envTex} attach="environment" /> : null;
}

function PlanetAssembly({
  stations,
  selectedStationId,
  activeLayer,
  orbitEnabled,
  reducedMotion,
  onSelectStation,
}: {
  stations: BiomeStation[];
  selectedStationId: string;
  activeLayer: TelemetryLayerId | "all";
  orbitEnabled: boolean;
  reducedMotion: boolean;
  onSelectStation: (id: string) => void;
}) {
  const globeRef = useRef<THREE.Group>(null);
  const earthTex = useMemo(() => createProceduralEarthTexture(), []);
  const { camera, size } = useThree();
  const targetCamPos = useRef(new THREE.Vector3(0, 1.4, 6.2));

  useEffect(() => {
    return () => earthTex.dispose();
  }, [earthTex]);

  const pinData = useMemo(() => {
    return stations.map((st) => ({
      station: st,
      pos: latLonToVector3(st.lat, st.lon, 2.04),
    }));
  }, [stations]);

  const corridorCurves = useMemo(() => {
    const northSea = latLonToVector3(54.8, 2.3, 2.05);
    const atacama = latLonToVector3(-23.5, -69.2, 2.05);
    const svalbard = latLonToVector3(78.2, 15.6, 2.05);
    const himalaya = latLonToVector3(35.4, 76.2, 2.05);

    const mkArc = (a: THREE.Vector3, b: THREE.Vector3) => {
      const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(2.55);
      return new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, mid, b), 32, 0.014, 8, false);
    };

    return [mkArc(northSea, svalbard), mkArc(northSea, atacama), mkArc(svalbard, himalaya)];
  }, []);

  useFrame((_, delta) => {
    const damp = reducedMotion ? 1 : Math.min(1, delta * 3.8);
    const selected = stations.find((s) => s.id === selectedStationId) ?? stations[0];

    // Rotate globe slightly when ambient idle OR camera locks onto selected coordinate
    if (!orbitEnabled && selected) {
      const pinDir = latLonToVector3(selected.lat, selected.lon, 1).normalize();
      const mobileDist = size.width < 600 ? 10.2 : 8.4;
      targetCamPos.current.copy(pinDir).multiplyScalar(mobileDist);
      targetCamPos.current.y = THREE.MathUtils.clamp(
        targetCamPos.current.y + 0.55,
        -2.8,
        4.2
      );
      camera.position.lerp(targetCamPos.current, damp);
      camera.lookAt(0, 0, 0);
    }

    if (globeRef.current && !orbitEnabled && !reducedMotion) {
      globeRef.current.rotation.y += delta * 0.035;
    }
  });

  return (
    <group ref={globeRef}>
      {/* Core Earth Sphere */}
      <mesh>
        <sphereGeometry args={[2.0, 48, 48]} />
        <meshStandardMaterial
          map={earthTex}
          roughness={0.58}
          metalness={0.08}
          envMapIntensity={1.15}
        />
      </mesh>

      {/* Atmospheric Fresnel Halo */}
      <mesh>
        <sphereGeometry args={[2.16, 40, 40]} />
        <shaderMaterial
          vertexShader={ATMOSPHERE_VERT}
          fragmentShader={ATMOSPHERE_FRAG}
          transparent
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Equatorial Cartographic Orbital Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.46, 0.008, 8, 96]} />
        <meshBasicMaterial color="#0F5E9C" transparent opacity={0.35} />
      </mesh>

      {/* Clean Grid / Climate Corridor Arcs */}
      {corridorCurves.map((geo, idx) => (
        <mesh key={idx} geometry={geo}>
          <meshBasicMaterial color={idx === 1 ? "#158058" : "#0F5E9C"} transparent opacity={0.62} />
        </mesh>
      ))}

      {/* Clickable 3D Station Pins */}
      {pinData.map(({ station, pos }) => {
        const isSelected = station.id === selectedStationId;
        const dimmed = activeLayer !== "all" && station.layer !== activeLayer;
        const pinColor =
          station.layer === "cryosphere"
            ? "#0F5E9C"
            : station.layer === "biosphere"
            ? "#158058"
            : "#C26A1B";

        return (
          <group
            key={station.id}
            position={pos}
            onClick={(ev) => {
              ev.stopPropagation();
              onSelectStation(station.id);
            }}
          >
            <mesh>
              <sphereGeometry args={[isSelected ? 0.075 : 0.048, 16, 16]} />
              <meshBasicMaterial
                color={isSelected ? "#0F5E9C" : pinColor}
                transparent
                opacity={dimmed ? 0.3 : 1}
              />
            </mesh>
            {isSelected && (
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.1, 0.145, 24]} />
                <meshBasicMaterial color="#0F5E9C" side={THREE.DoubleSide} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

export default function TerraGlobeScene(props: TerraGlobeSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [2.5, 2.8, 8.4], fov: 35, near: 0.1, far: 50 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (ev) => {
          ev.preventDefault();
          props.onContextLost();
        });
      }}
    >
      <GlobeEnvironment />
      <ambientLight intensity={0.75} color="#EEF4F6" />
      <directionalLight position={[6, 5, 6]} intensity={2.2} color="#FFFFFF" />
      <directionalLight position={[-6, -3, -4]} intensity={0.65} color="#7CC4E8" />

      <PlanetAssembly
        stations={props.stations}
        selectedStationId={props.selectedStationId}
        activeLayer={props.activeLayer}
        orbitEnabled={props.orbitEnabled}
        reducedMotion={props.reducedMotion}
        onSelectStation={props.onSelectStation}
      />

      {props.orbitEnabled && (
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={3.8}
          maxDistance={9.5}
          enableDamping
          dampingFactor={0.07}
        />
      )}
    </Canvas>
  );
}
