# TERRA — Planetary Systems & Climate Technology Observatory

> **Storyline:** *"Understand our planet. Reimagine its future."*  
> Scientific editorial atlas featuring a procedural 3D Earth globe, sourced atmospheric/energy baselines, animated climate transects, and interactive decarbonization scenario curves.

## Key Experiences

- **Interactive 3D Earth Globe (`TerraOpeningSection`, `TerraGlobeScene`, `earthTexture`):** Synthesized `2048×1024` bathymetry & continental globe with Fresnel atmospheric rim shader, curved corridor arcs, clickable `lat`/`lon` telemetry pins (`TR-01`..`TR-06`), smooth orbital focusing, and `2D Cartographic Atlas` fallback (`TerraGlobeFallback`).
- **Animated Regional Flux Transects (`PlanetaryAtlasSection` & `/observatory`):** Synchronized contour vector flows paired with planetary studio plates (`/images/plate-*.jpg`).
- **Decarbonization Trajectory Modeler (`EnergyTransitionSection` & `/energy`, `/research`):** Interactive 2024–2050 clean electricity curves anchored cleanly to the sourced **IEA 2024 (`~32%`)** renewable electricity baseline and **NOAA Mauna Loa 2024 (`424.61 ppm`)** atmospheric reference, with explicit separation of sourced facts vs. clearly labeled illustrative scenario models.

## Tech Stack

- Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS
- Three.js · React Three Fiber · Drei
- GSAP · Motion · Lenis Smooth Scroll · Lucide Icons

## Local Development

```bash
npm install
npm run dev
# Opens http://localhost:3000
```

*Portfolio concept note — empirical citations explicitly reference NOAA Mauna Loa Observatory (2024) and IEA (2024); scenario trajectories and monitoring zones are clearly identified illustrative models.*
