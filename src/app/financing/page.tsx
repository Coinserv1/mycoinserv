import type { Metadata } from "next";
import Link from "next/link";
import { Phone, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { AnimatedSection } from "@/components/sections/animated-section";
import { company } from "@/data/company";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Vending Machine Financing",
  description:
    "Explore CoinServ financing options for vending machine purchases, including flexible terms and application guidance for qualified buyers.",
  path: "/financing",
  keywords: ["vending machine financing", "equipment financing", "finance vending machines"],
});

const financingBenefits = [
  "100% financing available",
  "No prepayment penalties",
  "90 days same as cash",
  "Programs tailored to your needs",
  "Quick approval process",
  "Does not affect personal credit on some models",
];

export default function FinancingPage() {
  return (
    <>
      <PageHeader
        title="Financing"
        description="Flexible financing programs to help you buy commercial vending equipment."
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <AnimatedSection>
              <h2 className="font-serif text-3xl font-bold">
                Buy Equipment Without Heavy Up-Front Cash
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                Equipment financing can accelerate your rollout while preserving cash flow. The
                process is simple: complete an application, receive an approval decision, review
                terms, and move to purchase.
              </p>
              <p className="mt-4 text-lg text-muted-foreground">
                Programs are tailored to the buyer and order size. For larger purchases, additional
                documentation may be required during underwriting.
              </p>
              <p className="mt-4 text-muted-foreground">
                Email financial documents to:{" "}
                <a href={`mailto:${company.creditEmail}`} className="font-semibold text-teal">
                  {company.creditEmail}
                </a>
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <div className="rounded-xl border bg-card p-8">
                <h3 className="font-serif text-2xl font-bold">Financing Benefits</h3>
                <ul className="mt-6 space-y-4">
                  {financingBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                      <span className="text-lg">{benefit}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild className="bg-teal text-white hover:bg-teal-dark">
                    <Link href="/financing/apply">
                      Apply Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={`tel:${company.phoneRaw}`}>
                      <Phone className="mr-2 h-4 w-4" />
                      Call Us
                    </a>
                  </Button>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
