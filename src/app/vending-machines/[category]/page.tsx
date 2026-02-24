import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { CategoryShortlistGrid } from "@/components/product/category-shortlist-grid";
import { categories, getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { absoluteUrl, buildMetadata, siteUrl } from "@/lib/seo";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return categories
    .filter((cat) => getProductsByCategory(cat.slug).length > 0)
    .map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) return {};
  return buildMetadata({
    title: cat.name,
    description: cat.description,
    path: `/vending-machines/${cat.slug}`,
    keywords: [cat.name, "commercial vending machines", "vending machine quote"],
    ogImage: cat.image,
  });
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) notFound();

  const categoryProducts = getProductsByCategory(category);
  if (categoryProducts.length === 0) notFound();
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Vending Machines",
        item: `${siteUrl}/vending-machines`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: cat.name,
        item: `${siteUrl}/vending-machines/${cat.slug}`,
      },
    ],
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${cat.name} vending machines`,
    itemListElement: categoryProducts.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.name,
      url: absoluteUrl(`/vending-machines/${product.category}/${product.slug}`),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <PageHeader title={cat.name} description={cat.description} />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 rounded-xl border bg-muted/30 p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-teal">Pricing Clarity</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Category cards show typical starting points and estimated monthly financing for
              qualified buyers. Final quotes are based on machine configuration, freight, and
              delivery access.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-md bg-teal px-3 py-2 text-xs font-semibold text-white hover:bg-teal-dark"
              >
                Request Exact Quote
              </Link>
              <Link
                href="/financing"
                className="inline-flex items-center rounded-md border px-3 py-2 text-xs font-semibold hover:bg-muted"
              >
                See Financing Options
              </Link>
            </div>
          </div>
          <CategoryShortlistGrid products={categoryProducts} categorySlug={category} />
        </div>
      </section>
    </>
  );
}
