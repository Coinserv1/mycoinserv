import type { Product } from "@/data/products";

interface PricingCue {
  startingAt: number;
  monthlyFrom: number;
}

const categoryPricing: Record<string, PricingCue> = {
  combo: { startingAt: 5495, monthlyFrom: 139 },
  snack: { startingAt: 4295, monthlyFrom: 109 },
  "cold-drinks": { startingAt: 4495, monthlyFrom: 114 },
  food: { startingAt: 6995, monthlyFrom: 177 },
  coffee: { startingAt: 3895, monthlyFrom: 99 },
  others: { startingAt: 4995, monthlyFrom: 127 },
};

const productPricingOverrides: Record<string, PricingCue> = {
  "cs-snakmart-23-mini-combo": { startingAt: 3495, monthlyFrom: 89 },
  "cs-inf-5-wide-combo": { startingAt: 6995, monthlyFrom: 177 },
  "cs-dz5w-chill-center": { startingAt: 8995, monthlyFrom: 229 },
  "cafe-express-fresh-brew-coffee": { startingAt: 3895, monthlyFrom: 99 },
};

export function getPricingCue(product: Product): PricingCue {
  return productPricingOverrides[product.slug] ?? categoryPricing[product.category] ?? categoryPricing.others;
}

export function formatUsd(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
