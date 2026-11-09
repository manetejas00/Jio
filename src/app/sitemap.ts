import type { MetadataRoute } from "next";
import { absoluteUrl, indexablePaths, indexingEnabled } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Omit synthetic last-modified dates: a response date is not a content update.
  return indexingEnabled ? indexablePaths.map(path => ({url: absoluteUrl(path)})) : [];
}
