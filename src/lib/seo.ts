import type { Metadata } from "next";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.coinserv.com";
export const defaultOgImage = "/combomachine1.png";
export const brandName = "CoinServ Vending Machine Sales";

export function absoluteUrl(path: string): string {
  if (!path) return siteUrl;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

interface BuildMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  ogImage?: string;
}

export function buildMetadata(input: BuildMetadataInput): Metadata {
  const canonical = input.path;
  const image = input.ogImage || defaultOgImage;
  const brandedTitle = input.title.toLowerCase().includes("coinserv")
    ? input.title
    : `${input.title} | ${brandName}`;

  return {
    title: brandedTitle,
    description: input.description,
    ...(input.keywords ? { keywords: input.keywords } : {}),
    alternates: {
      canonical,
    },
    openGraph: {
      title: brandedTitle,
      description: input.description,
      url: absoluteUrl(canonical),
      siteName: brandName,
      type: input.type || "website",
      images: [
        {
          url: absoluteUrl(image),
          alt: "CoinServ vending machine sales",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description: input.description,
      images: [absoluteUrl(image)],
    },
  };
}
