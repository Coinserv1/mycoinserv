import type { Metadata } from "next";
import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { AnimatedSection } from "@/components/sections/animated-section";
import { company } from "@/data/company";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Machine Sales Notice",
    description:
      "CoinServ focuses on vending machine sales and financing. Browse equipment options or request a quote for replacements.",
    path: "/parts-services/refrigeration-repair",
    keywords: ["vending machine replacement", "machine sales only", "coinserv quote"],
  }),
  robots: {
    index: false,
    follow: true,
  },
};

export default function RefrigerationRepairPage() {
  return (
    <>
      <PageHeader
        title="Machine Sales Only"
        description="CoinServ does not provide field service or refrigeration repair."
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <AnimatedSection>
              <div className="space-y-6 rounded-xl border bg-card p-8 text-lg leading-relaxed text-muted-foreground">
                <p>
                  CoinServ is focused on commercial vending machine sales. If you need support for
                  existing equipment, please contact your machine manufacturer&apos;s parts or tech
                  line.
                </p>
                <p>
                  If you are considering replacing an aging machine, we can help you compare new and
                  refurbished options and provide a quote.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button asChild className="bg-teal text-white hover:bg-teal-dark">
                    <Link href="/vending-machines">
                      Browse Machines
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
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
    </>
  );
}
