"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/data/products";
import { getSafeProductImage } from "@/lib/images";
import { formatUsd, getPricingCue } from "@/lib/pricing";

interface ProductCardProps {
  product: Product;
  showShortlistToggle?: boolean;
  shortlisted?: boolean;
  onToggleShortlist?: (product: Product) => void;
}

export function ProductCard({
  product,
  showShortlistToggle = false,
  shortlisted = false,
  onToggleShortlist,
}: ProductCardProps) {
  const paymentReady = product.features.some((feature) =>
    /credit|debit|cashless|mdb|payment/i.test(feature)
  );
  const refrigerated = product.features.some((feature) =>
    /refrigerat|cold|frozen|temperature/i.test(feature)
  );
  const selections = product.specifications?.Selections;
  const pricingCue = getPricingCue(product);
  const imageSrc = getSafeProductImage(product.image, product.category);

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className="relative">
      {showShortlistToggle && (
        <button
          type="button"
          onClick={() => onToggleShortlist?.(product)}
          className={`absolute top-2 right-2 z-20 rounded-md border px-2 py-1 text-xs font-semibold shadow-sm ${
            shortlisted
              ? "border-teal bg-teal text-white"
              : "border-border bg-background/95 text-foreground hover:bg-muted"
          }`}
        >
          {shortlisted ? "Shortlisted" : "Shortlist"}
        </button>
      )}
      <Link
        href={`/vending-machines/${product.category}/${product.slug}`}
        className="group block overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-lg"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-muted/50">
          <Image
            src={imageSrc}
            alt={product.name}
            fill
            className="object-contain p-6 transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>
        <div className="p-4">
          <div className="mb-2 flex flex-wrap gap-2">
            <Badge variant="secondary" className="text-xs">
              {product.brand}
            </Badge>
            {paymentReady && (
              <Badge variant="outline" className="text-xs">
                Card Ready
              </Badge>
            )}
            {refrigerated && (
              <Badge variant="outline" className="text-xs">
                Refrigerated
              </Badge>
            )}
          </div>
          <h3 className="font-serif text-lg font-semibold leading-tight group-hover:text-teal">
            {product.name}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
            {product.description}
          </p>
          <div className="mt-2 rounded-md bg-muted/40 p-2">
            <p className="text-xs font-medium text-foreground/90">
              Typical starting price: {formatUsd(pricingCue.startingAt)}
            </p>
            <p className="text-xs text-muted-foreground">
              Estimated financing from {formatUsd(pricingCue.monthlyFrom)}/mo
            </p>
          </div>
          {selections && (
            <p className="mt-2 text-xs font-medium text-foreground/80">Selections: {selections}</p>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
