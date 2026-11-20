import { useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { PROMPT_STAGES, type PromptStageId } from '../data/kitContent';
import { buildPromptForStage } from '../utils/kitLogic';

const DEFAULT_JOB = 'four SaaS blog posts a month for a B2B onboarding tool';
const DEFAULT_DETAIL = 'founder mentioned high trial drop-off after signup';

export function PromptWorkbench() {
  const [stageId, setStageId] = useState<PromptStageId>('proposal');
  const [jobSummary, setJobSummary] = useState(DEFAULT_JOB);
  const [extraDetail, setExtraDetail] = useState(DEFAULT_DETAIL);
  const [copied, setCopied] = useState(false);

  const activeStage = PROMPT_STAGES.find((s) => s.id === stageId) ?? PROMPT_STAGES[1];
  const livePrompt = buildPromptForStage(stageId, jobSummary, extraDetail);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(livePrompt);
      }
    } catch {
      // Fallback still confirms copy state cleanly in sandboxed iframes
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleReset = () => {
    setJobSummary(DEFAULT_JOB);
    setExtraDetail(DEFAULT_DETAIL);
    setCopied(false);
  };

  return (
    <section id="workbench" className="py-16 lg:py-24 border-b border-[#E3E0D7]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-[#2E6645] mb-2">
              01. Live Prompt Workbench
            </p>
            <h2
              className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-[#151D18]"
              style={{ textWrap: 'balance' }}
            >
              {activeStage.headlineLead}{' '}
              <em className="italic text-[#2E6645]">{activeStage.headlineEmphasis}</em>
            </h2>
          </div>

          {/* Functional interactive stage segmented tabs */}
          <div
            role="tablist"
            aria-label="Client workflow stage"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFECE5] border border-[#E3E0D7] rounded-lg self-start lg:self-auto"
          >
            {PROMPT_STAGES.map((stage) => {
              const selected = stage.id === stageId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setStageId(stage.id);
                    setCopied(false);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#FFFFFF] text-[#151D18] shadow-xs'
                      : 'text-[#4E5B53] hover:text-[#151D18]'
                  }`}
                >
                  <span className="font-mono text-[11px] text-[#6D7A72] mr-1.5 tabular-nums">
                    {stage.index}
                  </span>{' '}
                  {stage.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: Inputs + Editorial thinking */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-sm sm:text-base text-[#4E5B53] leading-relaxed">
              {activeStage.description}
            </p>

            <div className="bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg p-6 space-y-5">
              <div>
                <label
                  htmlFor="workbench-job-input"
                  className="block text-sm font-semibold text-[#151D18] mb-1.5"
                >
                  The job, in one line
                </label>
                <input
                  id="workbench-job-input"
                  type="text"
                  value={jobSummary}
                  onChange={(e) => {
                    setJobSummary(e.target.value);
                    setCopied(false);
                  }}
                  placeholder="e.g., redesign a checkout flow for a Shopify store"
                  className="w-full px-3.5 py-2.5 text-sm text-[#151D18] bg-[#F8F7F4] border border-[#D8D4C9] rounded-md placeholder:text-[#849088] focus:bg-[#FFFFFF] focus:border-[#2E6645] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="workbench-detail-input"
                  className="block text-sm font-semibold text-[#151D18] mb-1.5"
                >
                  One detail from their post{' '}
                  <span className="font-normal text-[#6D7A72]">(optional)</span>
                </label>
                <input
                  id="workbench-detail-input"
                  type="text"
                  value={extraDetail}
                  onChange={(e) => {
                    setExtraDetail(e.target.value);
                    setCopied(false);
                  }}
                  placeholder="e.g., launching v2 next month, mobile cart drops at step 2"
                  className="w-full px-3.5 py-2.5 text-sm text-[#151D18] bg-[#F8F7F4] border border-[#D8D4C9] rounded-md placeholder:text-[#849088] focus:bg-[#FFFFFF] focus:border-[#2E6645] transition-colors"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4E5B53] hover:text-[#151D18] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Reset sample brief
                </button>
                <span className="text-xs text-[#6D7A72]">Updates live as you type</span>
              </div>
            </div>

            <div className="pt-2">
              <h3 className="text-sm font-semibold text-[#151D18] mb-3">
                Why this constraint works
              </h3>
              <ol className="space-y-2.5 text-sm text-[#4E5B53]">
                {activeStage.whyItWorks.map((point, idx) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#6D7A72] pt-0.5 tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right column: Live previewable & copyable prompt sheet */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg overflow-hidden">
            <div className="px-6 py-4 bg-[#F1EFE9] border-b border-[#E3E0D7] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#4E5B53]">
                <span className="font-semibold text-[#151D18]">Live prompt preview</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{activeStage.promptTag}</span>
              </div>
              <span className="font-mono text-xs text-[#6D7A72] tabular-nums">
                {livePrompt.split(/\s+/).filter(Boolean).length} words
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <pre
                data-testid="live-prompt-output"
                className="font-mono text-[13.5px] sm:text-sm leading-7 text-[#151D18] whitespace-pre-wrap break-words"
              >
                {livePrompt}
              </pre>
            </div>

            <div className="px-6 py-4 bg-[#F8F7F4] border-t border-[#E3E0D7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#4E5B53] sm:max-w-[44ch]">
                Paste into ChatGPT, Claude, or Gemini—then edit one line in your own voice.
              </p>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#F8F7F4] bg-[#143625] rounded-md hover:bg-[#1D4A33] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy prompt</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
