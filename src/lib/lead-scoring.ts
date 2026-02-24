type LeadTemperature = "hot" | "warm" | "cold";

interface LeadScoreResult {
  score: number;
  temperature: LeadTemperature;
  reasons: string[];
}

function clampScore(score: number): number {
  if (score < 0) return 0;
  if (score > 100) return 100;
  return score;
}

function toTemperature(score: number): LeadTemperature {
  if (score >= 70) return "hot";
  if (score >= 40) return "warm";
  return "cold";
}

export function scoreQuoteLead(payload: Record<string, unknown>): LeadScoreResult {
  let score = 10;
  const reasons: string[] = [];

  const timeline = String(payload.timeline ?? "");
  const budget = String(payload.budgetRange ?? "");
  const machineType = String(payload.machineType ?? "");
  const phone = String(payload.phone ?? "");
  const message = String(payload.message ?? "");

  if (timeline === "asap") {
    score += 25;
    reasons.push("ASAP timeline");
  } else if (timeline === "30-days") {
    score += 18;
    reasons.push("30-day timeline");
  } else if (timeline === "60-90-days") {
    score += 10;
    reasons.push("60-90 day timeline");
  }

  if (budget === "25k-plus") {
    score += 20;
    reasons.push("High budget range");
  } else if (budget === "10k-25k") {
    score += 14;
    reasons.push("Mid-high budget range");
  } else if (budget === "5k-10k") {
    score += 8;
    reasons.push("Defined budget range");
  } else if (budget === "financing-first") {
    score += 12;
    reasons.push("Financing-ready intent");
  }

  if (machineType && machineType !== "not-sure") {
    score += 10;
    reasons.push("Specific machine type selected");
  }

  if (phone.trim().length >= 10) {
    score += 12;
    reasons.push("Phone provided");
  }

  if (message.trim().length >= 50) {
    score += 8;
    reasons.push("Detailed requirements shared");
  }

  const finalScore = clampScore(score);
  return {
    score: finalScore,
    temperature: toTemperature(finalScore),
    reasons,
  };
}

export function scoreFinancingLead(payload: Record<string, unknown>): LeadScoreResult {
  let score = 20;
  const reasons: string[] = [];

  const machineCount = String(payload.machineCount ?? "");
  const financedBefore = String(payload.financedBefore ?? "");
  const annualSalary = String(payload.annualSalary ?? "");
  const yearsEmployed = String(payload.yearsEmployed ?? "");
  const primaryPhone = String(payload.primaryPhone ?? "");

  if (machineCount === "5+") {
    score += 25;
    reasons.push("High machine volume");
  } else if (machineCount === "4-5") {
    score += 18;
    reasons.push("Multi-machine plan");
  } else if (machineCount === "2-3") {
    score += 12;
    reasons.push("Growth-oriented plan");
  }

  if (financedBefore === "Yes") {
    score += 12;
    reasons.push("Prior financing history");
  }

  if (primaryPhone.trim().length >= 10) {
    score += 10;
    reasons.push("Phone provided");
  }

  if (annualSalary.trim().length > 0) {
    score += 6;
    reasons.push("Income data provided");
  }

  if (yearsEmployed.trim().length > 0) {
    score += 6;
    reasons.push("Employment duration provided");
  }

  const finalScore = clampScore(score);
  return {
    score: finalScore,
    temperature: toTemperature(finalScore),
    reasons,
  };
}
