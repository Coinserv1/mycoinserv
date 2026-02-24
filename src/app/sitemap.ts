import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { getSafeProductImage } from "@/lib/images";
import { absoluteUrl, siteUrl } from "@/lib/seo";
const now = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/contact",
    "/financing",
    "/parts-services",
    "/start-up",
    "/vending-machines",
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = categories
    .filter((cat) => products.some((p) => p.category === cat.slug))
    .map((cat) => ({
      url: `${siteUrl}/vending-machines/${cat.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [absoluteUrl(cat.image)],
    }));

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteUrl}/vending-machines/${product.category}/${product.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
    images: [absoluteUrl(getSafeProductImage(product.image, product.category))],
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
