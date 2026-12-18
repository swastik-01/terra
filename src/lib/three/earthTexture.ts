import * as THREE from "three";

// Converts equirectangular lon (-180..180), lat (-90..90) into 2D canvas coords
function projectPoint(lon: number, lat: number, w: number, h: number): [number, number] {
  const x = ((lon + 180) / 360) * w;
  const y = ((90 - lat) / 180) * h;
  return [x, y];
}

function drawContinent(
  ctx: CanvasRenderingContext2D,
  coords: [number, number][],
  w: number,
  h: number
) {
  if (coords.length === 0) return;
  ctx.beginPath();
  coords.forEach(([lon, lat], i) => {
    const [x, y] = projectPoint(lon, lat, w, h);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

export function createProceduralEarthTexture(): THREE.CanvasTexture {
  const w = 2048;
  const h = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // Bathymetric gradient ocean
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, h);
  oceanGrad.addColorStop(0, "#1D5E82");
  oceanGrad.addColorStop(0.18, "#0F4D78");
  oceanGrad.addColorStop(0.5, "#0B3E63");
  oceanGrad.addColorStop(0.84, "#13557C");
  oceanGrad.addColorStop(1, "#D8E8EE");
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, w, h);

  // Graticule grid
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 1;
  for (let lon = -150; lon <= 150; lon += 30) {
    const [x] = projectPoint(lon, 0, w, h);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const [, y] = projectPoint(0, lat, w, h);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Stylized scientific editorial landmasses
  ctx.fillStyle = "#2A8460";
  ctx.strokeStyle = "#88BEA5";
  ctx.lineWidth = 1.6;

  // North & Central America
  drawContinent(
    ctx,
    [
      [-164, 66], [-136, 68], [-98, 70], [-82, 62], [-64, 52],
      [-70, 42], [-80, 30], [-95, 26], [-85, 10], [-104, 19],
      [-120, 34], [-130, 52],
    ],
    w,
    h
  );
  // Greenland
  drawContinent(
    ctx,
    [[-52, 62], [-42, 74], [-22, 78], [-18, 70], [-40, 60]],
    w,
    h
  );
  // South America
  drawContinent(
    ctx,
    [
      [-78, 9], [-62, 10], [-42, -3], [-36, -11], [-48, -28],
      [-65, -44], [-70, -54], [-76, -42], [-72, -16],
    ],
    w,
    h
  );
  // Europe
  drawContinent(
    ctx,
    [
      [-9, 37], [4, 44], [0, 51], [10, 58], [26, 70],
      [42, 66], [38, 46], [24, 38], [8, 40],
    ],
    w,
    h
  );
  // Africa
  drawContinent(
    ctx,
    [
      [-16, 16], [-6, 35], [14, 33], [32, 30], [49, 12],
      [42, -8], [32, -28], [20, -34], [12, -18], [6, 5],
    ],
    w,
    h
  );
  // Eurasia / Asia
  drawContinent(
    ctx,
    [
      [40, 66], [75, 72], [118, 73], [160, 65], [142, 46],
      [124, 36], [110, 20], [98, 14], [78, 8], [66, 24],
      [48, 30], [36, 40],
    ],
    w,
    h
  );
  // Australia
  drawContinent(
    ctx,
    [
      [114, -22], [130, -12], [145, -16], [152, -28], [142, -38],
      [120, -34],
    ],
    w,
    h
  );
  // High-contrast ice cap silhouette (Antarctica)
  ctx.fillStyle = "#E6F0F2";
  ctx.strokeStyle = "#FFFFFF";
  drawContinent(
    ctx,
    [
      [-180, -73], [-90, -71], [0, -70], [90, -68], [180, -72],
      [180, -90], [-180, -90],
    ],
    w,
    h
  );

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export function latLonToVector3(
  lat: number,
  lon: number,
  radius: number
): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}
