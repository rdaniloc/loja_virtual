import type { MetadataRoute } from "next";
import { categories, products } from "@/lib/catalog";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/catalogo",
    ...categories.map(({ slug }) => `/categorias/${slug}`),
    ...products.map(({ slug }) => `/produtos/${slug}`),
  ];

  return routes.map((route) => ({ url: new URL(route, siteUrl).href }));
}
