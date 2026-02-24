import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  Truck,
  Banknote,
  Flag,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Gauge,
  ShoppingBag,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/sections/animated-section";
import { CategoryCard } from "@/components/product/category-card";
import { ProductCard } from "@/components/product/product-card";
import { FAQSection } from "@/components/sections/faq-section";
import { company } from "@/data/company";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { faqItems } from "@/data/faq";
import { buildMetadata, siteUrl } from "@/lib/seo";

const featureIcons = {
  truck: Truck,
  banknote: Banknote,
  flag: Flag,
} as const;

const featuredSlugs = [
  "cs-dz5w-chill-center",
  "evoke-vt3",
  "mp40-snack-vending-machine",
  "bc40-black-diamond",
];

const locationRecommendations = [
  {
    title: "Office / Corporate",
    description: "Focus on combo or snack + drink mix with cashless options and reliable uptime.",
    quoteHref:
      "/contact?locationType=office&timeline=30-days&message=Please recommend top 3 machine options for an office location.",
    links: [
      { label: "Combo Machines", href: "/vending-machines/combo" },
      { label: "Snack Machines", href: "/vending-machines/snack" },
      { label: "Cold Drink Machines", href: "/vending-machines/cold-drinks" },
    ],
  },
  {
    title: "Apartment / Multifamily",
    description: "Prioritize larger-capacity snack and drink equipment for all-day resident demand.",
    quoteHref:
      "/contact?locationType=apartment&timeline=30-days&message=Please recommend top 3 machine options for an apartment or multifamily location.",
    links: [
      { label: "Combo Machines", href: "/vending-machines/combo" },
      { label: "Cold Drink Machines", href: "/vending-machines/cold-drinks" },
      { label: "Food Machines", href: "/vending-machines/food" },
    ],
  },
  {
    title: "Schools / Campuses",
    description: "Balance beverage demand with snack variety and easy payment options.",
    quoteHref:
      "/contact?locationType=school&timeline=60-90-days&message=Please recommend top 3 machine options for a school or campus location.",
    links: [
      { label: "Snack Machines", href: "/vending-machines/snack" },
      { label: "Cold Drink Machines", href: "/vending-machines/cold-drinks" },
      { label: "Combo Machines", href: "/vending-machines/combo" },
    ],
  },
];

export const metadata: Metadata = buildMetadata({
  title: "Vending Machine Sales Since 1985",
  description:
    "Buy commercial vending machines with expert consultation, financing options, and nationwide delivery from CoinServ.",
  path: "/",
  keywords: [
    "vending machine sales",
    "commercial vending machines",
    "vending machine financing",
    "buy vending machine",
  ],
});

export default function HomePage() {
  const yearsInBusiness = new Date().getFullYear() - 1985;
  const featuredProducts = products.filter((product) => featuredSlugs.includes(product.slug));
  const availableCategories = categories.filter(
    (cat) => products.filter((p) => p.category === cat.slug).length > 0
  );
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Featured vending machines",
    itemListElement: featuredProducts.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${siteUrl}/vending-machines/${product.category}/${product.slug}`,
      name: product.name,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      {/* Hero */}
      <section className="hero-grid-bg relative overflow-hidden py-24 sm:py-32 lg:py-40">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <AnimatedSection>
              <p className="text-sm font-semibold uppercase tracking-widest text-teal-light">
                Vending Machine Sales Since 1985
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Buy the Right Vending Machines for{" "}
                <span className="text-teal-light">Higher Revenue Per Location</span>
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="mt-6 text-lg leading-relaxed text-white/70 sm:text-xl">
                CoinServ is focused on machine sales only. We help you choose models that match
                your foot traffic, product mix, payment preferences, and budget.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-teal text-white hover:bg-teal-dark">
                  <Link href="/vending-machines">
                    Browse Machines
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <Link href="/contact">
                    Request a Quote
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <a href={`tel:${company.phoneRaw}`}>
                    <Phone className="mr-2 h-4 w-4" />
                    {company.phone}
                  </a>
                </Button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/80">
                <span className="rounded-full border border-white/20 px-3 py-1">Card & mobile payment-ready options</span>
                <span className="rounded-full border border-white/20 px-3 py-1">New + refurbished inventory</span>
                <span className="rounded-full border border-white/20 px-3 py-1">Financing available</span>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Feature Badges */}
      <section className="border-b bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-3">
            {company.features.map((feature, i) => {
              const Icon = featureIcons[feature.icon];
              return (
                <AnimatedSection key={feature.title} delay={i * 0.1}>
                  <div className="surface-card flex h-full items-start gap-4 p-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-teal/10">
                      <Icon className="h-6 w-6 text-teal" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{feature.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="surface-card p-4 text-center">
              <p className="text-2xl font-bold text-teal">{yearsInBusiness}+</p>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Years in Vending</p>
            </div>
            <div className="surface-card p-4 text-center">
              <p className="text-2xl font-bold text-teal">{products.length}</p>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Machine Models</p>
            </div>
            <div className="surface-card p-4 text-center">
              <p className="text-2xl font-bold text-teal">{availableCategories.length}</p>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Machine Categories</p>
            </div>
          </div>
        </div>
      </section>

      {/* Buyer Confidence */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <AnimatedSection>
              <p className="text-sm font-semibold uppercase tracking-widest text-teal">Why Buyers Choose CoinServ</p>
              <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Clear Guidance. Better-Fit Machines.</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Most buyers contact sales after doing online research. We designed this site to make
                your decision easier with clear machine categories, financing paths, and direct quote
                support.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.15}>
              <div className="grid gap-4">
                <div className="surface-card flex items-start gap-3 p-5">
                  <ShieldCheck className="mt-0.5 h-5 w-5 text-teal" />
                  <p className="text-sm text-muted-foreground">
                    Quote clarity: machine model, configuration, and delivery assumptions are outlined before purchase.
                  </p>
                </div>
                <div className="surface-card flex items-start gap-3 p-5">
                  <CreditCard className="mt-0.5 h-5 w-5 text-teal" />
                  <p className="text-sm text-muted-foreground">
                    Financing options for qualified buyers, including programs built for growth-oriented operators.
                  </p>
                </div>
                <div className="surface-card flex items-start gap-3 p-5">
                  <Truck className="mt-0.5 h-5 w-5 text-teal" />
                  <p className="text-sm text-muted-foreground">
                    Nationwide shipping and machine options from trusted commercial manufacturers.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Buyer Safeguards */}
      <section className="border-y bg-muted/20 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal">
                Verified Buyer Safeguards
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
                Clear Scope Before You Buy
              </h2>
            </div>
          </AnimatedSection>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <AnimatedSection>
              <div className="surface-card h-full p-5">
                <ShieldCheck className="h-5 w-5 text-teal" />
                <h3 className="mt-3 font-semibold">Quote Scope Transparency</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Every quote outlines model assumptions, configuration scope, and freight factors.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.08}>
              <div className="surface-card h-full p-5">
                <CreditCard className="h-5 w-5 text-teal" />
                <h3 className="mt-3 font-semibold">Financing Path Visibility</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  See estimated monthly paths early, then confirm terms through financing review.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.16}>
              <div className="surface-card h-full p-5">
                <Truck className="h-5 w-5 text-teal" />
                <h3 className="mt-3 font-semibold">Delivery Planning Upfront</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Freight and site-access factors are reviewed before finalizing your purchase.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Compare Like a Buyer */}
      <section className="border-y bg-muted/30 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal">What to Compare First</p>
              <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
                Make a Better Machine Decision Faster
              </h2>
            </div>
          </AnimatedSection>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <AnimatedSection>
              <div className="surface-card h-full p-5">
                <Gauge className="h-5 w-5 text-teal" />
                <h3 className="mt-3 font-semibold">Traffic + Capacity Fit</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Match selections and capacity to location demand so you avoid understocking or overbuying.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.08}>
              <div className="surface-card h-full p-5">
                <CreditCard className="h-5 w-5 text-teal" />
                <h3 className="mt-3 font-semibold">Payment Capability</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Prioritize card and mobile-ready options to align with today&apos;s payment expectations.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.16}>
              <div className="surface-card h-full p-5">
                <Building2 className="h-5 w-5 text-teal" />
                <h3 className="mt-3 font-semibold">Location Type</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Office, school, apartment, and industrial sites often require different machine configurations.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="border-t bg-muted/30 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal">
                Machine Categories
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
                Shop by Machine Type
              </h2>
            </div>
          </AnimatedSection>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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

      {/* Top Picks by Location */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal">Top Picks by Location</p>
              <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
                Start with the Right 3 Options
              </h2>
            </div>
          </AnimatedSection>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {locationRecommendations.map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.08}>
                <div className="surface-card h-full p-5">
                  <h3 className="font-serif text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                  <div className="mt-4 space-y-2">
                    {item.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="block rounded-md border px-3 py-2 text-sm font-semibold transition hover:border-teal/50 hover:bg-teal/5 hover:text-teal"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href={item.quoteHref}
                    className="mt-4 inline-flex items-center rounded-md bg-teal px-3 py-2 text-sm font-semibold text-white hover:bg-teal-dark"
                  >
                    Get Top 3 Recommendations
                  </Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Buying Process */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal">Simple Process</p>
              <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">From Research to Quote in 3 Steps</h2>
            </div>
          </AnimatedSection>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <AnimatedSection>
              <div className="surface-card h-full p-5">
                <ShoppingBag className="h-5 w-5 text-teal" />
                <p className="text-xs font-semibold uppercase tracking-wide text-teal">Step 1</p>
                <h3 className="mt-2 font-semibold">Browse Categories</h3>
                <p className="mt-2 text-sm text-muted-foreground">Shortlist machine types that fit your use case.</p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.08}>
              <div className="surface-card h-full p-5">
                <ShieldCheck className="h-5 w-5 text-teal" />
                <p className="text-xs font-semibold uppercase tracking-wide text-teal">Step 2</p>
                <h3 className="mt-2 font-semibold">Compare Specs</h3>
                <p className="mt-2 text-sm text-muted-foreground">Review selections, payment compatibility, and footprint.</p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.16}>
              <div className="surface-card h-full p-5">
                <ArrowRight className="h-5 w-5 text-teal" />
                <p className="text-xs font-semibold uppercase tracking-wide text-teal">Step 3</p>
                <h3 className="mt-2 font-semibold">Request a Quote</h3>
                <p className="mt-2 text-sm text-muted-foreground">Get recommendations tailored to your location and budget.</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Featured Machines */}
      <section className="border-y bg-muted/20 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal">Featured Machines</p>
              <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Popular Buyer Shortlist</h2>
            </div>
          </AnimatedSection>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, i) => (
              <AnimatedSection key={product.slug} delay={i * 0.08}>
                <ProductCard product={product} />
              </AnimatedSection>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button asChild variant="outline">
              <Link href="/vending-machines">View All Machines</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Financing + Quote CTA */}
      <section className="border-y bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <AnimatedSection>
              <div className="surface-card h-full p-8">
                <p className="text-sm font-semibold uppercase tracking-widest text-teal">Financing</p>
                <h2 className="mt-3 font-serif text-3xl font-bold">
                  Flexible Terms for Qualified Buyers
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Apply online and review options that fit your budget and growth plan.
                </p>
                <Button asChild className="mt-6 bg-teal text-white hover:bg-teal-dark">
                  <Link href="/financing/apply">Apply for Financing</Link>
                </Button>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.12}>
              <div className="surface-card h-full p-8">
                <p className="text-sm font-semibold uppercase tracking-widest text-teal">Machine Quote</p>
                <h2 className="mt-3 font-serif text-3xl font-bold">
                  Get a Recommendation + Quote
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Tell us your location type and machine goals. We will suggest options and pricing.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild className="bg-teal text-white hover:bg-teal-dark">
                    <Link href="/contact">Request a Quote</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={`tel:${company.phoneRaw}`}>
                      <Phone className="mr-2 h-4 w-4" />
                      {company.phone}
                    </a>
                  </Button>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal">FAQ</p>
              <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Buying Questions</h2>
            </div>
          </AnimatedSection>
          <div className="mx-auto mt-12 max-w-3xl">
            <FAQSection />
          </div>
        </div>
      </section>
    </>
  );
}
