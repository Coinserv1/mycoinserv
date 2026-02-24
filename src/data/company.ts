export const company = {
  name: "CoinServ",
  tagline: "Vending Machine Sales Since 1985",
  phone: "(703) 323-8000",
  phoneRaw: "7033238000",
  email: "info@coinserv.com",
  creditEmail: "credit@coinserv.com",
  owner: "Marty Stein",
  region: "Washington DC Area & Nationwide",
  address: {
    area: "Northern Virginia, DC and parts of Montgomery County",
  },
  support: {
    sales: { phone: "703-323-8000", label: "Machine Sales" },
    federalParts: {
      phone: "800-833-4411",
      hours: "8 AM-4:30 PM CST",
      label: "Manufacturer Parts Desk (Federal)",
    },
    federalTech: {
      phone: "800-833-4411",
      hours: "8 AM-4:30 PM CST",
      label: "Manufacturer Tech Line (Federal)",
    },
    localDC: {
      phone: "703-323-8000",
      hours: "9am-6pm EST",
      label: "Machine Sales Consultation",
    },
  },
  about: {
    intro:
      "CoinServ owner Marty Stein has been involved in the vending industry for decades. That experience shaped a practical approach to equipment buying: choose machines that fit your location volume, product mix, budget, and growth plan.",
    current:
      "Today, CoinServ is focused on one thing: selling quality vending machines with clear recommendations, financing options, and straightforward buying guidance.",
    philosophy:
      "We prefer real conversations before quoting. Every location is different, so we review your traffic, space, payment requirements, and budget first, then recommend the right machine options.",
    whatAreWe:
      "For experienced operators, we help you compare new and refurbished machine options and move quickly from spec review to quote and delivery.",
    newVendors:
      "For first-time buyers, we keep the process simple: match machine types to your goals, explain financing paths, and provide clear next steps for ordering.",
  },
  features: [
    {
      title: "Nationwide Delivery",
      description:
        "Machines ship across the U.S. with clear delivery coordination and expectations.",
      icon: "truck" as const,
    },
    {
      title: "100% Financing",
      description:
        "Flexible financing options with fast application flow and transparent terms.",
      icon: "banknote" as const,
    },
    {
      title: "Commercial-Grade Equipment",
      description:
        "Machine models selected for reliability, modern payments, and long-term value.",
      icon: "flag" as const,
    },
  ],
} as const;
