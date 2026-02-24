import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  DollarSign,
  LayoutGrid,
  CreditCard,
  Warehouse,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { AnimatedSection } from "@/components/sections/animated-section";
import { company } from "@/data/company";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Vending Machine Buyer Guide",
  description:
    "Use CoinServ's buyer guide to compare vending machine options, plan your budget, and request a better-fit quote.",
  path: "/start-up",
  keywords: ["vending machine buyer guide", "how to buy vending machines", "vending startup guide"],
});

const buyerChecklist = [
  { icon: Warehouse, label: "Location type and daily foot traffic" },
  { icon: LayoutGrid, label: "Machine footprint and product mix goals" },
  { icon: CreditCard, label: "Cashless, card, and mobile payment requirements" },
  { icon: DollarSign, label: "Budget range and financing preference" },
];

export default function StartUpPage() {
  return (
    <>
      <PageHeader
        title="Buyer Guide"
        description="A practical framework to buy the right vending machines for your goals."
      />

      {/* Quick Context */}
      <section className="bg-amber py-8 text-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-widest">2026 Buyer Reality</p>
              <p className="mt-2 font-serif text-xl font-bold sm:text-2xl">
                Most buyers research options online first. The right machine fit and payment
                readiness usually matter more than a low upfront price alone.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Buying Framework */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <AnimatedSection>
              <h2 className="font-serif text-3xl font-bold sm:text-4xl">How to Buy Smarter</h2>
              <div className="mt-6 space-y-4 text-muted-foreground">
                <p>
                  Start with your location and usage assumptions, not just machine aesthetics. A
                  strong purchase decision links capacity, payment systems, and product mix to real
                  demand at the site.
                </p>
                <p>
                  Cashless-capable machines are now the default expectation in many settings.
                  Financing can help you preserve cash while upgrading to better equipment.
                </p>
                <p className="font-semibold text-foreground">
                  Short version: fit beats hype. The best machine is the one matched to your site
                  and operating model.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <h3 className="font-serif text-2xl font-bold">Pre-Quote Checklist</h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {buyerChecklist.map((benefit) => (
                  <div
                    key={benefit.label}
                    className="flex items-center gap-3 rounded-lg border bg-card p-4"
                  >
                    <benefit.icon className="h-5 w-5 shrink-0 text-teal" />
                    <span className="text-sm font-medium">{benefit.label}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* What to Compare */}
      <section className="border-t bg-muted/30 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <AnimatedSection>
              <h2 className="font-serif text-3xl font-bold">What to Compare Before You Buy</h2>
              <div className="mt-8 space-y-6 text-lg leading-relaxed text-muted-foreground">
                <p>
                  Compare machine capacity, vend reliability features, payment compatibility, and
                  energy profile. These factors often impact long-term performance more than a small
                  upfront price difference.
                </p>
                <p>
                  Ask for the exact model configuration on your quote, including card/tap capability,
                  estimated freight assumptions, and warranty details.
                </p>
                <p>
                  If you are scaling across multiple sites, request a staged purchase plan so you can
                  deploy in phases without overcommitting cash.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-serif text-3xl font-bold">Ready to Review Machine Options?</h2>
              <p className="mt-4 text-lg text-white/70">
                Tell us what you need and we will recommend best-fit models with financing options.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="bg-teal text-white hover:bg-teal-dark">
                  <a href={`tel:${company.phoneRaw}`}>
                    <Phone className="mr-2 h-4 w-4" />
                    Call {company.phone}
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <Link href="/contact">
                    Request a Quote
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
