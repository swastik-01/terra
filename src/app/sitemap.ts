import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://terra-observatory.example";
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/observatory`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/energy`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/research`, changeFrequency: "monthly", priority: 0.85 },
  ];
}
