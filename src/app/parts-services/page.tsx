import type { Metadata } from "next";
import { Phone, Wrench, Headset } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { AnimatedSection } from "@/components/sections/animated-section";
import { company } from "@/data/company";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Vending Parts Resources",
  description:
    "Find manufacturer support resources for vending machine parts and technical help, plus machine replacement options from CoinServ.",
  path: "/parts-services",
  keywords: ["vending machine parts resources", "vending support contacts", "machine replacement options"],
});

export default function PartsServicesPage() {
  return (
    <>
      <PageHeader
        title="Parts Resources"
        description="CoinServ sells machines. For service and technical support, use these manufacturer support channels."
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <AnimatedSection>
              <div className="rounded-xl border bg-card p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal/10">
                  <Wrench className="h-6 w-6 text-teal" />
                </div>
                <h2 className="mt-4 font-serif text-2xl font-bold">Manufacturer Support Lines</h2>
                <div className="mt-6 space-y-4">
                  <div className="rounded-lg bg-muted/50 p-4">
                    <p className="font-semibold">{company.support.federalParts.label}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Call{" "}
                      <a
                        href={`tel:${company.support.federalParts.phone.replace(/-/g, "")}`}
                        className="font-semibold text-teal"
                      >
                        {company.support.federalParts.phone}
                      </a>{" "}
                      &middot; {company.support.federalParts.hours}
                    </p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-4">
                    <p className="font-semibold">{company.support.federalTech.label}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Call{" "}
                      <a
                        href={`tel:${company.support.federalTech.phone.replace(/-/g, "")}`}
                        className="font-semibold text-teal"
                      >
                        {company.support.federalTech.phone}
                      </a>{" "}
                      &middot; {company.support.federalTech.hours}
                    </p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-4">
                    <p className="font-semibold">{company.support.localDC.label}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Call{" "}
                      <a
                        href={`tel:${company.support.localDC.phone.replace(/-/g, "")}`}
                        className="font-semibold text-teal"
                      >
                        {company.support.localDC.phone}
                      </a>{" "}
                      &middot; {company.support.localDC.hours}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <div className="rounded-xl border bg-card p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber/10">
                  <Headset className="h-6 w-6 text-amber" />
                </div>
                <h2 className="mt-4 font-serif text-2xl font-bold">Need a New Machine Instead?</h2>
                <p className="mt-4 text-muted-foreground">
                  If your current equipment is no longer cost-effective to maintain, we can help you
                  compare replacement options and financing.
                </p>
              </div>

              <div className="mt-8 rounded-xl border bg-slate-900 p-8 text-white">
                <h3 className="font-serif text-xl font-bold">Need Help?</h3>
                <p className="mt-2 text-white/70">
                  Talk to our team about machine replacement options and quote details.
                </p>
                <Button
                  asChild
                  className="mt-4 bg-teal text-white hover:bg-teal-dark"
                >
                  <a href={`tel:${company.phoneRaw}`}>
                    <Phone className="mr-2 h-4 w-4" />
                    Call {company.phone}
                  </a>
                </Button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
