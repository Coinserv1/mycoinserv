function isEnabled(value: string | undefined): boolean {
  return value === "true" || value === "1";
}

export const featureFlags = {
  leadScoring: isEnabled(process.env.ENABLE_LEAD_SCORING),
  advancedAttribution: isEnabled(process.env.NEXT_PUBLIC_ENABLE_ADVANCED_ATTRIBUTION),
  analyticsMirror: isEnabled(process.env.NEXT_PUBLIC_ENABLE_ANALYTICS_MIRROR),
} as const;
