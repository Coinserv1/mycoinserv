import { z } from "zod/v4";

const attributionSchema = {
  sessionId: z.string().optional(),
  firstTouchAt: z.string().optional(),
  firstLandingUrl: z.string().optional(),
  firstReferrer: z.string().optional(),
  landingUrl: z.string().optional(),
  pagePath: z.string().optional(),
  referrer: z.string().optional(),
  utmSource: z.string().optional(),
  utmMedium: z.string().optional(),
  utmCampaign: z.string().optional(),
  utmTerm: z.string().optional(),
  utmContent: z.string().optional(),
  gclid: z.string().optional(),
  fbclid: z.string().optional(),
  msclkid: z.string().optional(),
} as const;

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email("Please enter a valid email address"),
  phone: z.string().optional(),
  locationType: z.string().optional(),
  machineType: z.string().optional(),
  budgetRange: z.string().optional(),
  timeline: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  ...attributionSchema,
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

const usStates = [
  "AK", "AL", "AR", "AZ", "CA", "CO", "CT", "DC", "DE", "FL",
  "GA", "HI", "IA", "ID", "IL", "IN", "KS", "KY", "LA", "MA",
  "MD", "ME", "MI", "MN", "MO", "MS", "MT", "NC", "ND", "NE",
  "NH", "NJ", "NM", "NV", "NY", "OH", "OK", "OR", "PA", "RI",
  "SC", "SD", "TN", "TX", "UT", "VA", "VT", "WA", "WI", "WV", "WY",
] as const;

export const financialApplicationSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  interest: z.string().min(1, "Please select an option"),
  financedBefore: z.string().min(1, "Please select an option"),
  machineCount: z.string().min(1, "Please select an option"),
  businessName: z.string().min(2, "Business name is required"),
  physicalAddress: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  state: z.enum(usStates, { message: "Please select a state" }),
  zipcode: z.string().regex(/^\d{5}(-\d{4})?$/, "Enter a valid ZIP code"),
  primaryPhone: z.string().min(10, "Enter a valid phone number"),
  secondaryPhone: z.string().optional(),
  ssn: z.string().min(9, "Enter a valid SSN"),
  employerName: z.string().min(2, "Employer name is required"),
  employerPhone: z.string().min(10, "Enter a valid phone number"),
  annualSalary: z.string().min(1, "Annual salary is required"),
  yearsEmployed: z.string().min(1, "Years employed is required"),
  email: z.email("Please enter a valid email address"),
  agreeToTerms: z.literal(true, {
    message: "You must agree to the terms",
  }),
  ...attributionSchema,
});

export type FinancialApplicationData = z.infer<typeof financialApplicationSchema>;

export { usStates };
