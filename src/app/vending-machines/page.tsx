import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { AnimatedSection } from "@/components/sections/animated-section";
import { CategoryCard } from "@/components/product/category-card";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Vending Machines",
  description:
    "Browse commercial vending machine categories, compare models, and request a quote based on your location and budget.",
  path: "/vending-machines",
  keywords: ["vending machines", "combo vending machines", "snack vending machines"],
});

export default function VendingMachinesPage() {
  const availableCategories = categories.filter(
    (cat) => products.filter((p) => p.category === cat.slug).length > 0
  );

  return (
    <>
      <PageHeader
        title="Vending Machines"
        description="Compare machine categories and request a quote on the models that match your goals."
      />

      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="surface-card grid gap-6 p-6 lg:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-teal">Buyer Tip</p>
              <h2 className="mt-2 font-serif text-2xl font-bold">Choose by Location Demand, Not Just Price</h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Compare machine type, payment options, selections, and footprint first. Then evaluate
              financing and delivery timing.
            </p>
            <div className="flex items-center lg:justify-end">
              <Button asChild className="bg-teal text-white hover:bg-teal-dark">
                <Link href="/contact">Request a Quote</Link>
              </Button>
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/vending-machines/combo"
              className="surface-card block p-4 transition hover:border-teal/50 hover:bg-teal/5"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-teal">Best for</p>
              <p className="mt-1 font-semibold">Balanced snack + drink sales</p>
            </Link>
            <Link
              href="/vending-machines/snack"
              className="surface-card block p-4 transition hover:border-teal/50 hover:bg-teal/5"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-teal">Best for</p>
              <p className="mt-1 font-semibold">High snack demand locations</p>
            </Link>
            <Link
              href="/vending-machines/cold-drinks"
              className="surface-card block p-4 transition hover:border-teal/50 hover:bg-teal/5"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-teal">Best for</p>
              <p className="mt-1 font-semibold">High-traffic beverage demand</p>
            </Link>
            <Link
              href="/vending-machines/food"
              className="surface-card block p-4 transition hover:border-teal/50 hover:bg-teal/5"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-teal">Best for</p>
              <p className="mt-1 font-semibold">Fresh and refrigerated food</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-2">
            {availableCategories.map((cat, i) => (
              <AnimatedSection key={cat.slug} delay={i * 0.08}>
                <CategoryCard
                  category={cat}
                  count={products.filter((p) => p.category === cat.slug).length}
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
