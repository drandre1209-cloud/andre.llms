import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/services",
    "/products",
    "/work",
    "/references",
    "/about",
    "/contact",
  ];

  return routes.map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
