import { absoluteUrl, pageInfo, site, type SitePath } from "@/lib/site";
import { referenceServices } from "@/lib/referenceContent";
import { services } from "@/lib/studio";

/** Public facts only. No unverified location, contact details, ratings, or clients. */
export function StructuredData({path}: {path: SitePath}) {
  const url = absoluteUrl(path);
  const orgId = `${site.url}/#organization`;
  const websiteId = `${site.url}/#website`;
  const graph: Record<string, unknown>[] = [
    {"@type": "Organization", "@id": orgId, name: site.name, url: site.url, description: site.description, logo: {"@type": "ImageObject", url: absoluteUrl(site.logo)}},
    {"@type": "WebSite", "@id": websiteId, url: site.url, name: site.name, publisher: {"@id": orgId}, inLanguage: "en"},
    {"@type": path === "/about" ? "AboutPage" : path === "/contact" ? "ContactPage" : "WebPage", "@id": `${url}#webpage`, url, name: pageInfo[path].title, description: pageInfo[path].description, isPartOf: {"@id": websiteId}, about: {"@id": orgId}, inLanguage: "en", ...(path === "/" ? {} : {breadcrumb: {"@id": `${url}#breadcrumb`}})},
  ];
  if (path !== "/") graph.push({"@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [
    {"@type": "ListItem", position: 1, name: "Home", item: site.url},
    {"@type": "ListItem", position: 2, name: pageInfo[path].name, item: url},
  ]});
  if (path === "/services") {
    const offerings = [
      ...referenceServices.map(service => ({...service, catalogue: "reference"})),
      ...services.map(service => ({...service, catalogue: "studio"})),
    ];
    for (const service of offerings) graph.push({
      "@type": "Service", "@id": `${url}#${service.catalogue}-${service.id}`,
      name: service.title, serviceType: service.title, description: service.copy,
      provider: {"@id": orgId}, url: `${url}#service=${service.id}&catalogue=${service.catalogue}`,
    });
  }
  const json = JSON.stringify({"@context": "https://schema.org", "@graph": graph}).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: json}}/>;
}
