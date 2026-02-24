import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Phone, CheckCircle, Building2, PackageCheck, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AnimatedSection } from "@/components/sections/animated-section";
import { CategoryShortlistGrid } from "@/components/product/category-shortlist-grid";
import { products, getProductBySlug, getProductsByCategory } from "@/data/products";
import { getProductEducation } from "@/data/product-education";
import { getCategoryBySlug } from "@/data/categories";
import { company } from "@/data/company";
import { getSafeProductImage } from "@/lib/images";
import { formatUsd, getPricingCue } from "@/lib/pricing";
import { absoluteUrl, buildMetadata, siteUrl } from "@/lib/seo";

interface ProductPageProps {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({
    category: p.category,
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  const imageSrc = getSafeProductImage(product.image, product.category);
  return buildMetadata({
    title: product.name,
    description: product.description,
    path: `/vending-machines/${category}/${slug}`,
    keywords: [
      product.name,
      `${product.brand} vending machine`,
      `${product.category} vending machine`,
      "commercial vending machine sales",
    ],
    ogImage: imageSrc,
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { category, slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const cat = getCategoryBySlug(category);
  const related = getProductsByCategory(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);
  const pricingCue = getPricingCue(product);
  const education = getProductEducation(product);
  const technicalSpecs = Object.entries(education.technicalSpecifications);
  const imageSrc = getSafeProductImage(product.image, product.category);
  const lowerFeatures = product.features.join(" ").toLowerCase();
  const revenueLevers = [
    lowerFeatures.includes("credit") || lowerFeatures.includes("mdb")
      ? "Cashless-ready payment support helps reduce purchase friction and can lift conversion."
      : "Modern controls support easier pricing tests by selection to improve product mix performance.",
    lowerFeatures.includes("led") || lowerFeatures.includes("glass")
      ? "Strong product visibility improves impulse purchases in high-traffic locations."
      : "Clear product presentation and practical tray layouts support repeat purchases.",
    lowerFeatures.includes("elevator")
      ? "Elevator-style delivery reduces damage claims on fragile products, protecting margin."
      : "Reliable delivery architecture helps protect repeat sales and customer trust.",
  ];
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    image: absoluteUrl(imageSrc),
    category: product.category,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: pricingCue.startingAt,
      availability: "https://schema.org/InStock",
      url: `${siteUrl}/vending-machines/${product.category}/${product.slug}`,
    },
  };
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
        name: cat?.name ?? category,
        item: `${siteUrl}/vending-machines/${category}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: product.name,
        item: `${siteUrl}/vending-machines/${category}/${slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Breadcrumb */}
      <div className="border-b bg-muted/30">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-sm text-muted-foreground sm:px-6 lg:px-8">
          <Link href="/vending-machines" className="hover:text-teal">
            Vending Machines
          </Link>
          <span>/</span>
          {cat && (
            <>
              <Link href={`/vending-machines/${category}`} className="hover:text-teal">
                {cat.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-foreground">{product.name}</span>
        </div>
      </div>

      {/* Product Detail */}
      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Image */}
            <AnimatedSection>
              <div className="relative aspect-square overflow-hidden rounded-xl border bg-muted/30">
                <Image
                  src={imageSrc}
                  alt={product.name}
                  fill
                  className="object-contain p-8"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            </AnimatedSection>

            {/* Info */}
            <AnimatedSection delay={0.1}>
              <div>
                <Badge variant="secondary">{product.brand}</Badge>
                <h1 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">{product.name}</h1>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                  {product.description}
                </p>
                <p className="mt-3 text-base leading-relaxed text-foreground/90">{education.buyerSummary}</p>

                {product.condition && (
                  <p className="mt-4 rounded-lg bg-teal/10 p-4 text-sm text-teal-dark">
                    <strong>Condition:</strong> {product.condition}
                  </p>
                )}

                {product.features.length > 0 && (
                  <div className="mt-4 rounded-lg border bg-muted/30 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-teal">
                      Quick Highlights
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                      {product.features.slice(0, 3).map((feature) => (
                        <li key={feature}>- {feature}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <Separator className="my-6" />

                {/* CTA */}
                <div className="rounded-xl border bg-card p-6">
                  <p className="text-sm font-medium text-muted-foreground">
                    Contact us for pricing, configuration, and delivery details
                  </p>
                  <div className="mt-3 rounded-lg bg-muted/40 p-3">
                    <p className="text-sm font-semibold text-foreground">
                      Typical starting price: {formatUsd(pricingCue.startingAt)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Estimated financing from {formatUsd(pricingCue.monthlyFrom)}/mo for qualified
                      buyers.
                    </p>
                  </div>
                  <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
                    <li>- Final quote varies by configuration and freight destination.</li>
                    <li>- New equipment includes manufacturer-backed warranty terms.</li>
                    <li>- Financing terms depend on applicant profile and purchase size.</li>
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Button asChild className="bg-teal text-white hover:bg-teal-dark">
                      <a href={`tel:${company.phoneRaw}`}>
                        <Phone className="mr-2 h-4 w-4" />
                        Call {company.phone}
                      </a>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href="/contact">Request a Quote</Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href="/financing">View Financing Options</Link>
                    </Button>
                  </div>
                </div>

                {/* Sales + Education Blocks */}
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  <div className="rounded-lg border bg-muted/20 p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <Building2 className="h-4 w-4 text-teal" />
                      Ideal Locations
                    </div>
                    <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                      {education.idealLocations.map((location) => (
                        <li key={location}>- {location}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg border bg-muted/20 p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <PackageCheck className="h-4 w-4 text-teal" />
                      Best Product Mix
                    </div>
                    <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                      {education.bestForProducts.map((line) => (
                        <li key={line}>- {line}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg border bg-muted/20 p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <Wrench className="h-4 w-4 text-teal" />
                      Revenue Drivers
                    </div>
                    <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                      {revenueLevers.map((line) => (
                        <li key={line}>- {line}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Features */}
                {product.features.length > 0 && (
                  <div className="mt-8">
                    <h3 className="font-serif text-xl font-semibold">About This Machine</h3>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {product.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Specifications */}
                {technicalSpecs.length > 0 && (
                  <div className="mt-8">
                    <h3 className="font-serif text-xl font-semibold">Technical Specifications</h3>
                    <div className="mt-4 overflow-hidden rounded-lg border">
                      {technicalSpecs.map(([key, value], i) => (
                        <div
                          key={key}
                          className={`flex justify-between gap-4 px-4 py-3 text-sm ${
                            i % 2 === 0 ? "bg-muted/30" : ""
                          }`}
                        >
                          <span className="font-medium">{key}</span>
                          <span className="text-right text-muted-foreground">{value}</span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-3 text-xs text-muted-foreground">{education.confidenceNote}</p>
                  </div>
                )}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="border-t bg-muted/30 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold">Related Products</h2>
            <div className="mt-8">
              <CategoryShortlistGrid products={related} categorySlug={product.category} />
            </div>
            <div className="mt-8 text-center">
              <Button asChild variant="outline">
                <Link href={`/vending-machines/${category}`}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to {cat?.name ?? "Category"}
                </Link>
              </Button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
