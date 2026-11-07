import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://thenaturalbites.com";
  const now = new Date();

  const routes = [
    "",
    "/about",
    "/services",
    "/work",
    "/process",
    "/detail",
    "/contact",
    "/privacy",
    "/style",
    "/shop",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: (route === "" || route === "/services" || route === "/work"
      ? "weekly"
      : "monthly") as MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: route === "" ? 1.0 : route === "/services" || route === "/work" ? 0.9 : 0.7,
  }));
}
