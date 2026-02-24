"use client";

import { useState } from "react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { trackEvent } from "@/lib/analytics";
import { getClientAttribution } from "@/lib/attribution";
import { contactFormSchema, type ContactFormData } from "@/lib/schemas";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const searchParams = new URLSearchParams(window.location.search);
    const machineType = searchParams.get("machineType");
    const locationType = searchParams.get("locationType");
    const timeline = searchParams.get("timeline");
    const budgetRange = searchParams.get("budgetRange");
    const shortlist = searchParams.get("shortlist");
    const message = searchParams.get("message");

    if (machineType) setValue("machineType", machineType);
    if (locationType) setValue("locationType", locationType);
    if (timeline) setValue("timeline", timeline);
    if (budgetRange) setValue("budgetRange", budgetRange);
    if (message) setValue("message", message);
    else if (shortlist) {
      setValue("message", `Please quote these shortlisted machines: ${shortlist}`);
    }
  }, [setValue]);

  const onSubmit = async (data: ContactFormData) => {
    setSubmitError(null);
    const payload = {
      ...data,
      ...getClientAttribution(),
    };
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      trackEvent("quote_form_submit_success", {
        machine_type: data.machineType || "unspecified",
        location_type: data.locationType || "unspecified",
        timeline: data.timeline || "unspecified",
      });
      setSubmitted(true);
      return;
    }

    let message = "We could not send your quote request. Please call sales directly.";
    try {
      const json = (await res.json()) as { error?: string };
      if (json?.error) message = json.error;
    } catch {
      // no-op if response is not JSON
    }
    trackEvent("quote_form_submit_error", {
      status: res.status,
    });
    setSubmitError(message);
  };

  if (submitted) {
    return (
      <div className="rounded-xl border bg-teal/10 p-8 text-center">
        <h3 className="font-serif text-2xl font-bold text-teal-dark">Message Sent!</h3>
        <p className="mt-2 text-muted-foreground">
          Thank you for your quote request. We&apos;ll follow up shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">
            Name <span className="text-destructive">*</span>
          </Label>
          <Input id="name" {...register("name")} />
          {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">
            Email <span className="text-destructive">*</span>
          </Label>
          <Input id="email" type="email" {...register("email")} />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone No.</Label>
          <Input id="phone" type="tel" {...register("phone")} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="timeline">Purchase Timeline</Label>
          <select
            id="timeline"
            {...register("timeline")}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <option value="">Select timeline</option>
            <option value="asap">ASAP</option>
            <option value="30-days">Within 30 days</option>
            <option value="60-90-days">60-90 days</option>
            <option value="researching">Researching options</option>
          </select>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="locationType">Location Type</Label>
          <select
            id="locationType"
            {...register("locationType")}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <option value="">Select location</option>
            <option value="office">Office</option>
            <option value="apartment">Apartment / Multifamily</option>
            <option value="school">School</option>
            <option value="manufacturing">Manufacturing / Warehouse</option>
            <option value="healthcare">Healthcare</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="machineType">Machine Type</Label>
          <select
            id="machineType"
            {...register("machineType")}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <option value="">Select machine type</option>
            <option value="combo">Combo</option>
            <option value="snack">Snack</option>
            <option value="cold-drinks">Cold Drink</option>
            <option value="food">Food</option>
            <option value="coffee">Coffee</option>
            <option value="others">Specialty / Other</option>
            <option value="not-sure">Not sure yet</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="budgetRange">Budget Range</Label>
        <select
          id="budgetRange"
          {...register("budgetRange")}
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <option value="">Select budget range</option>
          <option value="under-5k">Under $5,000</option>
          <option value="5k-10k">$5,000-$10,000</option>
          <option value="10k-25k">$10,000-$25,000</option>
          <option value="25k-plus">$25,000+</option>
          <option value="financing-first">Financing first</option>
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">
          Tell us what you need <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="message"
          rows={5}
          placeholder="Example: 2 combo machines for an office with 150 people, card payment required, delivery target next month."
          {...register("message")}
        />
        {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-teal text-white hover:bg-teal-dark sm:w-auto"
      >
        {isSubmitting ? "Sending..." : "Request Quote"}
      </Button>
      {submitError && <p className="text-sm text-destructive">{submitError}</p>}
    </form>
  );
}
