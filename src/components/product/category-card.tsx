"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/data/categories";
import { getCategoryFallbackImage, getSafeProductImage } from "@/lib/images";

interface CategoryCardProps {
  category: Category;
  count: number;
}

export function CategoryCard({ category, count }: CategoryCardProps) {
  const imageSrc = getSafeProductImage(category.image, category.slug);

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Link
        href={`/vending-machines/${category.slug}`}
        className="group relative block overflow-hidden rounded-xl border bg-card"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-b from-muted/30 to-muted/60">
          <Image
            src={imageSrc || getCategoryFallbackImage(category.slug)}
            alt={category.name}
            fill
            className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
        <div className="p-7">
          <h3 className="font-serif text-2xl font-semibold group-hover:text-teal">
            {category.name}
          </h3>
          <p className="mt-2 text-base text-muted-foreground">{count} machines</p>
          <div className="mt-4 flex items-center gap-1 text-base font-medium text-teal">
            Browse Collection
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
