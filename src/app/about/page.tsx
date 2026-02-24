import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { AnimatedSection } from "@/components/sections/animated-section";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About CoinServ",
  description:
    "Learn about CoinServ's machine-sales-only approach and decades of experience helping commercial vending buyers choose better-fit equipment.",
  path: "/about",
  keywords: ["about coinserv", "vending machine company", "commercial vending consultants"],
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Welcome to CoinServ"
        description="Decades of vending industry experience focused on one thing: helping buyers choose the right machines."
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <AnimatedSection>
              <div className="mt-8 space-y-6 text-lg leading-relaxed text-muted-foreground">
                <p>
                  CoinServ is a family-owned business with more than 30 years of experience in the
                  vending industry. We understand which machine decisions improve long-term
                  performance and which mistakes cost buyers money.
                </p>
                <p>
                  Today, CoinServ is a machine-sales company. We work with experienced operators and
                  first-time buyers to match equipment with location goals, product strategy, and
                  budget.
                </p>
                <p>
                  We believe the best results come from real conversations. Instead of generic
                  one-size pricing online, we review your requirements and provide a quote built for
                  your use case.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

    </>
  );
}
