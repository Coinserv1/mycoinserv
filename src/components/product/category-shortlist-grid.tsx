"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/data/products";
import { trackEvent } from "@/lib/analytics";

interface CategoryShortlistGridProps {
  products: Product[];
  categorySlug: string;
}

const STORAGE_KEY = "coinserv-shortlist";

export function CategoryShortlistGrid({ products, categorySlug }: CategoryShortlistGridProps) {
  const [shortlist, setShortlist] = useState<Product[]>([]);
  const isHydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Product[];
      if (!Array.isArray(parsed)) return;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShortlist(parsed.slice(0, 3));
    } catch {
      // no-op if storage is unavailable
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(shortlist));
    } catch {
      // no-op if storage is unavailable
    }
  }, [shortlist]);

  const shortlistSet = useMemo(() => new Set(shortlist.map((item) => item.slug)), [shortlist]);

  const toggleShortlist = (product: Product) => {
    const wasSelected = shortlistSet.has(product.slug);
    if (!wasSelected && shortlist.length >= 3) {
      trackEvent("shortlist_limit_reached", {
        category: categorySlug,
      });
    }
    setShortlist((prev) => {
      const exists = prev.some((item) => item.slug === product.slug);
      if (exists) return prev.filter((item) => item.slug !== product.slug);
      if (prev.length >= 3) return prev;
      return [...prev, product];
    });
    trackEvent(wasSelected ? "shortlist_remove" : "shortlist_add", {
      category: categorySlug,
      product_slug: product.slug,
      product_name: product.name,
    });
  };

  const shortlistNames = shortlist.map((item) => item.name).join(" | ");
  const params = new URLSearchParams({
    machineType: categorySlug,
    shortlist: shortlistNames,
    message: `Please quote these shortlisted machines: ${shortlistNames}`,
  });

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.slug}
            product={product}
            showShortlistToggle
            shortlisted={shortlistSet.has(product.slug)}
            onToggleShortlist={toggleShortlist}
          />
        ))}
      </div>

      {isHydrated && shortlist.length > 0 && (
        <div className="fixed inset-x-0 bottom-16 z-30">
          <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
            <div className="rounded-xl border bg-background/95 p-3 shadow-lg backdrop-blur supports-[backdrop-filter]:bg-background/80">
              <p className="text-xs font-semibold uppercase tracking-wide text-teal">
                Shortlist ({shortlist.length}/3)
              </p>
              <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{shortlistNames}</p>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShortlist([]);
                    trackEvent("shortlist_clear", {
                      category: categorySlug,
                    });
                  }}
                  className="inline-flex items-center justify-center rounded-md border px-3 py-2 text-sm font-semibold hover:bg-muted"
                >
                  Clear
                </button>
                <Link
                  href={`/contact?${params.toString()}`}
                  onClick={() =>
                    trackEvent("shortlist_request_quote_click", {
                      category: categorySlug,
                      shortlist_count: shortlist.length,
                    })
                  }
                  className="inline-flex items-center justify-center rounded-md bg-teal px-3 py-2 text-sm font-semibold text-white hover:bg-teal-dark"
                >
                  Request Quote For Shortlist
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
