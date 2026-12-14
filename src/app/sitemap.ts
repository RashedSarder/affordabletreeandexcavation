import type { MetadataRoute } from "next";
import { serviceHref, services } from "@/content/services";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1 },
    { path: "/tree-services", priority: 0.9 },
    { path: "/excavation", priority: 0.9 },
    { path: "/contact", priority: 0.9 },
    { path: "/projects", priority: 0.7 },
    { path: "/about", priority: 0.6 },
    { path: "/reviews", priority: 0.6 },
    { path: "/service-area", priority: 0.7 },
  ];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p.path}`, changeFrequency: "monthly" as const, priority: p.priority })),
    ...services.map((s) => ({ url: `${site.url}${serviceHref(s)}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
