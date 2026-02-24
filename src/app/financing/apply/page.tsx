import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { AnimatedSection } from "@/components/sections/animated-section";
import { FinancialApplicationForm } from "@/components/forms/financial-application-form";
import { company } from "@/data/company";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Vending Financing Application",
    description:
      "Submit your CoinServ vending machine financing application to start approval and review financing options for your purchase.",
    path: "/financing/apply",
    keywords: ["vending financing application", "equipment finance application", "coinserv finance apply"],
  }),
  robots: {
    index: false,
    follow: true,
  },
};

export default function FinancialApplicationPage() {
  return (
    <>
      <PageHeader
        title="Financial Application"
        description="Complete the application below to get started with financing your vending equipment."
      />

      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="mb-8 rounded-xl border bg-amber/10 p-6">
              <p className="text-sm text-muted-foreground">
                For purchases over $25,000, please also email last year&apos;s tax returns and/or
                current year to date Profit and Loss Statement to{" "}
                <a href={`mailto:${company.creditEmail}`} className="font-semibold text-teal">
                  {company.creditEmail}
                </a>
                . Questions? Call {company.owner} at{" "}
                <a href={`tel:${company.phoneRaw}`} className="font-semibold text-teal">
                  {company.phone}
                </a>
                .
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <FinancialApplicationForm />
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
