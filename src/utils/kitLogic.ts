import type { GuideCategory, GuideItem, PromptStageId } from '../data/kitContent';

export function buildPromptForStage(
  stage: PromptStageId,
  jobSummary: string,
  extraContext = ''
): string {
  const cleanJob = jobSummary.trim() || '[paste your job post or brief here]';
  const cleanExtra = extraContext.trim();
  const contextLine = cleanExtra ? `\nCLIENT DETAIL TO REFERENCE: ${cleanExtra}` : '';

  switch (stage) {
    case 'discovery':
      return `Read this client inquiry for "${cleanJob}". Give me 5 short, plain-English discovery call questions that uncover: (1) the real business problem behind the deliverable, (2) who approves the final files, (3) what they tried before, (4) their hard deadline, and (5) budget comfort zone. Keep each question under 18 words—no sales jargon.${contextLine}\n\nJOB DETAILS:\n${cleanJob}`;

    case 'proposal':
      return `Read this job post. Write two opening lines for a freelance proposal.\nLine 1: name the client’s product and the specific problem they described, using their own words.\nLine 2: state the exact result I can deliver in one sentence.\nRules: No greeting, no "I am a", no compliments, no exclamation marks. Maximum 40 words total.${contextLine}\n\nJOB POST:\n${cleanJob}`;

    case 'pricing':
      return `Turn this freelance project into a fixed-fee package quote under 115 words.\nInclude: one clear total price, exact deliverables, 2 revision rounds included, realistic delivery timeline, and 50% deposit to start / 50% on delivery.\nRules: Do not mention hourly rates or estimated hours anywhere in the quote.${contextLine}\n\nPROJECT SCOPE:\n${cleanJob}`;

    case 'followup':
      return `Write a calm 3-sentence follow-up email 5 days after sending a proposal for "${cleanJob}".\nRules: Never write "just checking in", "touching base", or "bumping this". Ask one simple yes/no question about their launch timeline so they can reply in 5 seconds, and give them an easy out if priorities shifted.${contextLine}`;
  }
}

export function filterGuides(
  guides: GuideItem[],
  category: GuideCategory | 'All',
  query: string
): GuideItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return guides.filter((guide) => {
    const matchesCategory = category === 'All' || guide.category === category;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;

    return (
      guide.title.toLowerCase().includes(normalizedQuery) ||
      guide.category.toLowerCase().includes(normalizedQuery) ||
      guide.meta.toLowerCase().includes(normalizedQuery) ||
      guide.summary.toLowerCase().includes(normalizedQuery)
    );
  });
}

export interface FixedQuoteInputs {
  targetMonthlyIncome: number;
  billableHoursPerWeek: number;
  projectHours: number;
  bufferPercent: number;
}

export interface FixedQuoteResult {
  effectiveHourlyRate: number;
  baseCost: number;
  recommendedPackage: number;
  depositAmount: number;
  deliveryDays: number;
  quoteParagraph: string;
}

export function calculateFixedQuote(inputs: FixedQuoteInputs): FixedQuoteResult {
  const safeMonthly = Math.max(500, Math.min(100000, Number.isFinite(inputs.targetMonthlyIncome) ? inputs.targetMonthlyIncome : 4500));
  const safeWeeklyHours = Math.max(5, Math.min(60, Number.isFinite(inputs.billableHoursPerWeek) ? inputs.billableHoursPerWeek : 22));
  const safeProjectHours = Math.max(1, Math.min(500, Number.isFinite(inputs.projectHours) ? inputs.projectHours : 14));
  const safeBuffer = Math.max(0, Math.min(60, Number.isFinite(inputs.bufferPercent) ? inputs.bufferPercent : 25));

  // 4.2 working weeks per month accounts for admin, holidays, and non-billable pitching
  const monthlyBillableHours = safeWeeklyHours * 4.2;
  const effectiveHourlyRate = Math.ceil(safeMonthly / monthlyBillableHours);
  const baseCost = effectiveHourlyRate * safeProjectHours;
  const rawPackage = baseCost * (1 + safeBuffer / 100);

  // Round cleanly to the nearest $25 so the quote reads like an intentional human package
  const recommendedPackage = Math.max(100, Math.round(rawPackage / 25) * 25);
  const depositAmount = Math.round(recommendedPackage * 0.5);
  const deliveryDays = Math.max(3, Math.ceil((safeProjectHours / (safeWeeklyHours / 5)) * 1.4));

  const quoteParagraph = `The fixed package is ${formatCurrency(recommendedPackage)}: full scope delivered in ${deliveryDays} business days, including research and two consolidated revision rounds. Fifty percent (${formatCurrency(depositAmount)}) kicks off the schedule, and the remaining fifty percent is due on final delivery.`;

  return {
    effectiveHourlyRate,
    baseCost,
    recommendedPackage,
    depositAmount,
    deliveryDays,
    quoteParagraph,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
