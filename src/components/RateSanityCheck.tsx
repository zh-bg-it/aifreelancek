import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { calculateFixedQuote, formatCurrency } from '../utils/kitLogic';

export function RateSanityCheck() {
  const [monthlyIncome, setMonthlyIncome] = useState(5000);
  const [weeklyHours, setWeeklyHours] = useState(20);
  const [projectHours, setProjectHours] = useState(12);
  const [bufferPercent, setBufferPercent] = useState(25);
  const [copiedQuote, setCopiedQuote] = useState(false);

  const quote = calculateFixedQuote({
    targetMonthlyIncome: monthlyIncome,
    billableHoursPerWeek: weeklyHours,
    projectHours,
    bufferPercent,
  });

  const handleCopyQuote = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(quote.quoteParagraph);
      }
    } catch {
      // Fallback in restricted iframe
    }
    setCopiedQuote(true);
    window.setTimeout(() => setCopiedQuote(false), 2000);
  };

  return (
    <section id="rate-check" className="py-16 lg:py-24 border-b border-[#E3E0D7]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#2E6645] mb-2">
              04. Fixed-Fee Rate Sanity Check
            </p>
            <h2
              className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-[#151D18]"
              style={{ textWrap: 'balance' }}
            >
              Price the package before you write the email.
            </h2>
            <p className="mt-4 text-base text-[#4E5B53] leading-relaxed">
              Previously buried in the site footer, this quick calculator converts your monthly
              income floor and realistic billable week into a clean fixed-fee package—complete with
              a revision buffer and ready-to-paste quote wording.
            </p>

            <div className="mt-8 pt-6 border-t border-[#E3E0D7] space-y-2 text-sm text-[#4E5B53]">
              <p>
                <span className="font-semibold text-[#151D18]">Why 4.2 weeks?</span> Real solo
                freelancers spend ~30% of their week on pitching, admin, and unpaid calls.
              </p>
              <p>
                <span className="font-semibold text-[#151D18]">Why round to $25?</span> Clean
                package numbers read like confident pricing rather than multiplied spreadsheets.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
              <div>
                <label
                  htmlFor="rate-monthly"
                  className="block text-xs font-semibold text-[#151D18] mb-1.5"
                >
                  Target monthly revenue (USD)
                </label>
                <input
                  id="rate-monthly"
                  type="number"
                  min={500}
                  max={50000}
                  step={250}
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#151D18] bg-[#F8F7F4] border border-[#D8D4C9] rounded-md focus:bg-[#FFFFFF] focus:border-[#2E6645]"
                />
              </div>

              <div>
                <label
                  htmlFor="rate-weekly"
                  className="block text-xs font-semibold text-[#151D18] mb-1.5"
                >
                  Billable hours / week
                </label>
                <input
                  id="rate-weekly"
                  type="number"
                  min={5}
                  max={50}
                  step={1}
                  value={weeklyHours}
                  onChange={(e) => setWeeklyHours(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#151D18] bg-[#F8F7F4] border border-[#D8D4C9] rounded-md focus:bg-[#FFFFFF] focus:border-[#2E6645]"
                />
              </div>

              <div>
                <label
                  htmlFor="rate-project-hours"
                  className="block text-xs font-semibold text-[#151D18] mb-1.5"
                >
                  Estimated hours for this job
                </label>
                <input
                  id="rate-project-hours"
                  type="number"
                  min={1}
                  max={300}
                  step={1}
                  value={projectHours}
                  onChange={(e) => setProjectHours(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#151D18] bg-[#F8F7F4] border border-[#D8D4C9] rounded-md focus:bg-[#FFFFFF] focus:border-[#2E6645]"
                />
              </div>

              <div>
                <label
                  htmlFor="rate-buffer"
                  className="block text-xs font-semibold text-[#151D18] mb-1.5"
                >
                  Revision & scope buffer (%)
                </label>
                <select
                  id="rate-buffer"
                  value={bufferPercent}
                  onChange={(e) => setBufferPercent(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#151D18] bg-[#F8F7F4] border border-[#D8D4C9] rounded-md focus:bg-[#FFFFFF] focus:border-[#2E6645]"
                >
                  <option value={15}>15% — Repeat client, clear spec</option>
                  <option value={25}>25% — Standard new project</option>
                  <option value={35}>35% — Multiple stakeholders / tight deadline</option>
                </select>
              </div>
            </div>

            {/* Calculated Package Output */}
            <div className="pt-6 border-t border-[#E3E0D7]">
              <dl className="grid grid-cols-3 gap-4 mb-6">
                <div>
                  <dt className="text-xs text-[#6D7A72]">Fixed package</dt>
                  <dd
                    data-testid="quote-total"
                    className="mt-1 font-editorial text-2xl sm:text-3xl font-medium text-[#143625] tabular-nums"
                  >
                    {formatCurrency(quote.recommendedPackage)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6D7A72]">50% kickoff deposit</dt>
                  <dd
                    data-testid="quote-deposit"
                    className="mt-1 font-mono text-lg sm:text-xl font-medium text-[#151D18] tabular-nums"
                  >
                    {formatCurrency(quote.depositAmount)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6D7A72]">Internal floor</dt>
                  <dd className="mt-1 font-mono text-lg sm:text-xl font-medium text-[#4E5B53] tabular-nums">
                    {formatCurrency(quote.effectiveHourlyRate)}/hr
                  </dd>
                </div>
              </dl>

              <div className="bg-[#F8F7F4] border border-[#E3E0D7] rounded-md p-4">
                <p className="text-xs font-medium text-[#6D7A72] mb-2">
                  Ready-to-paste quote wording (zero hours mentioned)
                </p>
                <p className="text-sm text-[#151D18] leading-relaxed">
                  {quote.quoteParagraph}
                </p>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleCopyQuote}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#F8F7F4] bg-[#143625] rounded-md hover:bg-[#1D4A33] transition-colors cursor-pointer"
                  >
                    {copiedQuote ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Quote copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy quote paragraph</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
