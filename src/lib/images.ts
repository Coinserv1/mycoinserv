const categoryFallbackImages: Record<string, string> = {
  combo: "/combomachine1.png",
  snack: "/snackmachine1.png",
  "cold-drinks": "/colddrinkmachine1.png",
  food: "/foodmachine1.png",
  coffee: "/coffeemachine1.png",
  others: "/st5.png",
};

function isLikelyBrokenLegacyImage(url: string): boolean {
  return url.includes("coinserv.com/wp-content/uploads/");
}

export function getCategoryFallbackImage(categorySlug: string): string {
  return categoryFallbackImages[categorySlug] ?? "/st5.png";
}

export function getSafeProductImage(image: string, categorySlug: string): string {
  if (!image) return getCategoryFallbackImage(categorySlug);
  if (isLikelyBrokenLegacyImage(image)) return getCategoryFallbackImage(categorySlug);
  return image;
}
