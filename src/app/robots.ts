import type { MetadataRoute } from "next";
import { indexingEnabled, site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Preview URLs remain crawlable so search engines can read their noindex tags.
  // Preserve the existing general crawler policy; no AI training policy is invented.
  return {rules: {userAgent: "*", ...(indexingEnabled ? {allow: "/"} : {disallow: "/"})}, sitemap: `${site.url}/sitemap.xml`, host: site.url};
}
