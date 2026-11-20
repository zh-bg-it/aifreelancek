import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CASE_STUDY_MILESTONES } from '../data/kitContent';

export function CaseStudyLedger() {
  const [expandedId, setExpandedId] = useState<string>('quote-fixed');

  const toggleMilestone = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="case-study"
      className="py-16 lg:py-24 bg-[#132219] text-[#F4F3EE] border-b border-[#25382C]"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#9EC4AB] tracking-wide mb-2">
              03. Live Field Proof
            </p>
            <h2
              className="font-editorial text-3xl sm:text-4xl font-medium tracking-[-0.015em] text-[#FFFFFF]"
              style={{ textWrap: 'balance' }}
            >
              One real job, from job post to paid invoice.
            </h2>
            <p className="mt-3 text-base text-[#C4D1C8] leading-relaxed max-w-[58ch] tracking-[0.01em]">
              Every prompt in this kit was tested on actual client engagements. Below is the exact
              paper trail of a SaaS blog project—showing where a generic pitch failed, why the
              fixed quote beat the hourly estimate by 50%, and how the invoice cleared on Day 3.
            </p>
          </div>

          {/* Side-by-side proof summary (Quote A vs Quote B) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 bg-[#192D21] border border-[#2A4032] rounded-lg p-5">
            <div>
              <p className="text-xs text-[#9EB0A4]">Quote A · Hourly</p>
              <p className="mt-1 font-mono text-xl font-medium text-[#D6DFD8] tabular-nums">
                $480–600
              </p>
              <p className="mt-1 text-xs text-[#D9A79C]">Debated for 24h</p>
            </div>
            <div className="border-l border-[#2A4032] pl-4">
              <p className="text-xs text-[#9EC4AB]">Quote B · Fixed package</p>
              <p className="mt-1 font-mono text-xl font-medium text-[#FFFFFF] tabular-nums">
                $900 + $225
              </p>
              <p className="mt-1 text-xs text-[#A7D9B8]">Won in 4 hours</p>
            </div>
          </div>
        </div>

        {/* Clean Expandable Ledger Table (Zero overlapping rows, zero neon pills) */}
        <div className="border-t border-[#2A4032] divide-y divide-[#2A4032]">
          {CASE_STUDY_MILESTONES.map((item) => {
            const isOpen = expandedId === item.id;
            const outcomeColor =
              item.outcomeTone === 'positive'
                ? 'text-[#A7D9B8]'
                : item.outcomeTone === 'negative'
                  ? 'text-[#E3A89B]'
                  : 'text-[#C4D1C8]';

            return (
              <div
                key={item.id}
                className={`transition-colors duration-150 ${
                  isOpen ? 'bg-[#192D21]' : 'hover:bg-[#17291E]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleMilestone(item.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left px-4 sm:px-5 py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center cursor-pointer"
                >
                  <div className="md:col-span-4 flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#899E90] tabular-nums shrink-0">
                      {item.step}
                    </span>
                    <span className="font-medium text-base text-[#FFFFFF]">
                      {item.title}
                    </span>
                  </div>

                  <div className="md:col-span-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#B8C7BD] font-mono tabular-nums">
                    <span>{item.metricA}</span>
                    <span aria-hidden="true" className="text-[#566E5E]">·</span>
                    <span>{item.metricB}</span>
                    <span aria-hidden="true" className="text-[#566E5E]">·</span>
                    <span>{item.metricC}</span>
                  </div>

                  <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3">
                    <span className={`text-xs sm:text-sm font-medium ${outcomeColor}`}>
                      {item.outcome}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#899E90] transition-transform duration-150 shrink-0 ${
                        isOpen ? 'rotate-180 text-[#FFFFFF]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-6 pt-1 md:pl-14 max-w-3xl space-y-3">
                    <p className="text-sm sm:text-base text-[#D6E0D9] leading-relaxed tracking-[0.01em]">
                      {item.detail}
                    </p>
                    {item.quoteExcerpt && (
                      <blockquote className="p-4 rounded-md bg-[#132219] border border-[#2E4838] font-editorial text-base italic text-[#F4F3EE] leading-relaxed">
                        {item.quoteExcerpt}
                      </blockquote>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
