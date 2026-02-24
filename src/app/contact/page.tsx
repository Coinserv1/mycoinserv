import type { Metadata } from "next";
import { Phone, Mail, Clock, MapPin, CheckCircle } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { AnimatedSection } from "@/components/sections/animated-section";
import { ContactForm } from "@/components/forms/contact-form";
import { company } from "@/data/company";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact CoinServ",
  description:
    "Request a vending machine quote from CoinServ. Share your location and goals to get machine recommendations and financing options.",
  path: "/contact",
  keywords: ["vending machine quote", "contact coinserv", "vending machine consultation"],
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        description="Request a machine quote and get recommendations based on your location goals."
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            {/* Contact Info */}
            <AnimatedSection>
              <div className="space-y-8">
                <div className="surface-card p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-teal">
                    Quick Quote Track
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-bold">Get a Recommended Machine Plan</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Most buyers complete this form in under 2 minutes. We follow up with machine
                    options and quote guidance.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold">Contact Info</h2>
                  <div className="mt-6 space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal/10">
                        <Phone className="h-5 w-5 text-teal" />
                      </div>
                      <div>
                        <p className="font-semibold">Machine Sales</p>
                        <a
                          href={`tel:${company.phoneRaw}`}
                          className="text-lg text-teal hover:underline"
                        >
                          {company.support.sales.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal/10">
                        <Mail className="h-5 w-5 text-teal" />
                      </div>
                      <div>
                        <p className="font-semibold">Email</p>
                        <a
                          href={`mailto:${company.email}`}
                          className="text-teal hover:underline"
                        >
                          {company.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal/10">
                        <MapPin className="h-5 w-5 text-teal" />
                      </div>
                      <div>
                        <p className="font-semibold">Sales Coverage</p>
                        <p className="text-muted-foreground">{company.region}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-bold">Before You Request a Quote</h3>
                  <div className="mt-4 space-y-3">
                    <div className="rounded-lg bg-muted/50 p-4">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-teal" />
                        <p className="font-semibold">Share your location type</p>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">Office, school, apartment, manufacturing, or another high-traffic site.</p>
                    </div>
                    <div className="rounded-lg bg-muted/50 p-4">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-teal" />
                        <p className="font-semibold">Tell us your budget range</p>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">This helps us suggest the best-fit machine and financing path quickly.</p>
                    </div>
                    <div className="rounded-lg bg-muted/50 p-4">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <p className="font-semibold">Expected response</p>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">We follow up as soon as possible with machine recommendations and next steps.</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Contact Form */}
            <AnimatedSection delay={0.15}>
              <div className="rounded-xl border bg-card p-8">
                <h2 className="font-serif text-2xl font-bold">Machine Quote Form</h2>
                <p className="mt-2 text-muted-foreground">
                  Fill out the form and we&apos;ll send recommendations and next steps.
                </p>
                <div className="mt-4 rounded-lg bg-muted/40 p-4 text-sm text-muted-foreground">
                  <p className="font-semibold text-foreground">Fastest quote checklist</p>
                  <p className="mt-1">
                    Include machine type, estimated daily users, preferred payment methods, and your
                    target budget range.
                  </p>
                </div>
                <div className="mt-3 rounded-lg bg-muted/40 p-4 text-sm text-muted-foreground">
                  <p className="font-semibold text-foreground">What your quote includes</p>
                  <p className="mt-1">
                    Recommended models, pricing assumptions, delivery considerations, and financing
                    path options for qualified buyers.
                  </p>
                </div>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
