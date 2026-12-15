import type { MetadataRoute } from "next";

const siteUrl = "https://abdulbasitabubakar.cv";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/work",
    "/packages",
    "/references",
    "/contact",
    "/privacy-policy",
  ];

  return routes.map((route, index) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: index === 0 ? "weekly" : "monthly",
    priority: index === 0 ? 1 : route === "/packages" || route === "/work" ? 0.8 : 0.6,
  }));
}
