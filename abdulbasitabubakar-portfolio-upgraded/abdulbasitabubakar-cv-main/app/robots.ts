import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://abdulbasitabubakar.cv/sitemap.xml",
    host: "https://abdulbasitabubakar.cv",
  };
}
