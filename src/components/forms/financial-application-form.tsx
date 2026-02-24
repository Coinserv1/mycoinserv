"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  financialApplicationSchema,
  type FinancialApplicationData,
  usStates,
} from "@/lib/schemas";
import { trackEvent } from "@/lib/analytics";
import { getClientAttribution } from "@/lib/attribution";

const interestOptions = [
  "Interested in owning a machine for my non-vending business",
  "An existing vending operator",
  "New to vending & interested in financing my first vending purchase",
  "Other",
];

const machineCountOptions = ["1", "2-3", "4-5", "5+"];

function FormField({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">
        {label}
        {required && <span className="ml-1 text-destructive">*</span>}
      </Label>
      {children}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

export function FinancialApplicationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<FinancialApplicationData>({
    resolver: zodResolver(financialApplicationSchema),
  });

  const onSubmit = async (data: FinancialApplicationData) => {
    setSubmitError(null);
    const payload = {
      ...data,
      ...getClientAttribution(),
    };
    const res = await fetch("/api/financing-application", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      trackEvent("financing_form_submit_success", {
        machine_count: data.machineCount,
        financed_before: data.financedBefore,
      });
      setSubmitted(true);
      return;
    }

    let message = "We could not submit your application. Please call sales directly.";
    try {
      const json = (await res.json()) as { error?: string };
      if (json?.error) message = json.error;
    } catch {
      // no-op if response is not JSON
    }
    trackEvent("financing_form_submit_error", {
      status: res.status,
    });
    setSubmitError(message);
  };

  if (submitted) {
    return (
      <div className="rounded-xl border bg-teal/10 p-8 text-center">
        <h3 className="font-serif text-2xl font-bold text-teal-dark">Application Submitted!</h3>
        <p className="mt-2 text-muted-foreground">
          Thank you for your application. We will review it and contact you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Personal Info */}
      <div>
        <h3 className="font-serif text-xl font-bold">Personal Information</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <FormField label="First Name" error={errors.firstName?.message} required>
            <Input {...register("firstName")} />
          </FormField>
          <FormField label="Last Name" error={errors.lastName?.message} required>
            <Input {...register("lastName")} />
          </FormField>
        </div>
      </div>

      {/* Interest */}
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="I am" error={errors.interest?.message} required>
          <Select
            onValueChange={(v) => {
              setValue("interest", v);
              trigger("interest");
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select one..." />
            </SelectTrigger>
            <SelectContent>
              {interestOptions.map((opt) => (
                <SelectItem key={opt} value={opt}>
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>

        <FormField label="Financed with CoinServ before?" error={errors.financedBefore?.message} required>
          <Select
            onValueChange={(v) => {
              setValue("financedBefore", v);
              trigger("financedBefore");
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Yes">Yes</SelectItem>
              <SelectItem value="No">No</SelectItem>
            </SelectContent>
          </Select>
        </FormField>
      </div>

      <FormField label="Machines to finance in next 12 months" error={errors.machineCount?.message} required>
        <Select
          onValueChange={(v) => {
            setValue("machineCount", v);
            trigger("machineCount");
          }}
        >
          <SelectTrigger className="sm:w-48">
            <SelectValue placeholder="Select..." />
          </SelectTrigger>
          <SelectContent>
            {machineCountOptions.map((opt) => (
              <SelectItem key={opt} value={opt}>
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormField>

      {/* Business Info */}
      <div>
        <h3 className="font-serif text-xl font-bold">Business Information</h3>
        <div className="mt-4 grid gap-4">
          <FormField label="Business/DBA Name" error={errors.businessName?.message} required>
            <Input {...register("businessName")} />
          </FormField>
          <FormField label="Physical Address" error={errors.physicalAddress?.message} required>
            <Input {...register("physicalAddress")} />
          </FormField>
          <div className="grid gap-4 sm:grid-cols-3">
            <FormField label="City" error={errors.city?.message} required>
              <Input {...register("city")} />
            </FormField>
            <FormField label="State" error={errors.state?.message} required>
              <Select
                onValueChange={(v) => {
                  setValue("state", v as FinancialApplicationData["state"]);
                  trigger("state");
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="State..." />
                </SelectTrigger>
                <SelectContent>
                  {usStates.map((st) => (
                    <SelectItem key={st} value={st}>
                      {st}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormField>
            <FormField label="ZIP Code" error={errors.zipcode?.message} required>
              <Input {...register("zipcode")} placeholder="12345" />
            </FormField>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Primary Phone" error={errors.primaryPhone?.message} required>
              <Input {...register("primaryPhone")} type="tel" />
            </FormField>
            <FormField label="Secondary Phone" error={errors.secondaryPhone?.message}>
              <Input {...register("secondaryPhone")} type="tel" />
            </FormField>
          </div>
        </div>
      </div>

      {/* Employment */}
      <div>
        <h3 className="font-serif text-xl font-bold">Employment Information</h3>
        <div className="mt-4 grid gap-4">
          <FormField label="Social Security Number" error={errors.ssn?.message} required>
            <Input {...register("ssn")} type="password" className="sm:w-64" />
          </FormField>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Employer Company Name" error={errors.employerName?.message} required>
              <Input {...register("employerName")} />
            </FormField>
            <FormField label="Employer Phone" error={errors.employerPhone?.message} required>
              <Input {...register("employerPhone")} type="tel" />
            </FormField>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Annual Salary" error={errors.annualSalary?.message} required>
              <Input {...register("annualSalary")} placeholder="$" />
            </FormField>
            <FormField label="Years Employed" error={errors.yearsEmployed?.message} required>
              <Input {...register("yearsEmployed")} />
            </FormField>
          </div>
          <FormField label="Email" error={errors.email?.message} required>
            <Input {...register("email")} type="email" className="sm:w-96" />
          </FormField>
        </div>
      </div>

      {/* Agreement */}
      <div className="rounded-lg border bg-muted/30 p-4">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            {...register("agreeToTerms")}
            className="mt-1 h-4 w-4 rounded border-gray-300"
          />
          <span className="text-sm text-muted-foreground">
            By clicking &apos;Submit&apos; you agree to the terms of this financing application to
            Federal Finance. <span className="text-destructive">*</span>
          </span>
        </label>
        {errors.agreeToTerms && (
          <p className="mt-1 text-sm text-destructive">{errors.agreeToTerms.message}</p>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="bg-teal text-white hover:bg-teal-dark"
      >
        {isSubmitting ? "Submitting..." : "Submit Application"}
      </Button>
      {submitError && <p className="text-sm text-destructive">{submitError}</p>}
    </form>
  );
}
