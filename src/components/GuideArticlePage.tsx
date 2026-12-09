import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy } from 'lucide-react';
import { GUIDES, type GuideItem } from '../data/kitContent';
import { GUIDE_ARTICLES } from '../data/guideArticles';
import { EmailCapture } from './EmailCapture';

interface GuideArticlePageProps {
  guide: GuideItem;
  onNavigate: (path: string, hash?: string) => void;
}

// Guide pages that compare or review tools carry the earnings disclosure box.
const TOOL_GUIDE_IDS = new Set([
  'proposal-generators',
  'best-ai-tools-2026',
  'jasper-copyai-chatgpt',
  'design-tools-test',
  'ai-agents-test',
]);

export function GuideArticlePage({ guide, onNavigate }: GuideArticlePageProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const detail = GUIDE_ARTICLES[guide.id];
  const currentIdx = GUIDES.findIndex((g) => g.id === guide.id);
  const prevGuide = currentIdx > 0 ? GUIDES[currentIdx - 1] : null;
  const nextGuide = currentIdx >= 0 && currentIdx < GUIDES.length - 1 ? GUIDES[currentIdx + 1] : null;

  const handleCopy = async (text: string, idx: number) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // Clipboard fallback
    }
    setCopiedIndex(idx);
    window.setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <article className="py-12 lg:py-16">
      <div className="max-w-[820px] mx-auto px-6 sm:px-8">
        {/* Clean Editorial Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#6D7A72]">
          <button
            type="button"
            onClick={() => onNavigate('/', 'guides')}
            className="inline-flex items-center gap-1.5 text-[#4E5B53] hover:text-[#143625] font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All 19 guides</span>
          </button>
          <span aria-hidden="true">/</span>
          <span>{guide.category}</span>
          <span aria-hidden="true">·</span>
          <span>{guide.meta}</span>
        </nav>

        {/* Article Header — exact same Fraunces + Stone + Pine identity as Homepage */}
        <header className="pb-8 border-b border-[#E3E0D7]">
          <h1
            className="font-editorial text-3xl sm:text-5xl font-medium tracking-[-0.02em] leading-[1.1] text-[#151D18]"
            style={{ textWrap: 'balance' }}
          >
            {guide.title}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#4E5B53] leading-relaxed">
            {guide.summary}
          </p>

          <p className="mt-5 text-xs text-[#6D7A72] tabular-nums">
            By <span className="font-semibold text-[#151D18]">Zhiwar Darogar</span>
            <span aria-hidden="true" className="mx-2">·</span>
            Updated {detail?.updated ?? 'November 2026'}
            <span aria-hidden="true" className="mx-2">·</span>
            {guide.readTime}
          </p>
        </header>

        {/* Earnings disclosure — tool comparison pages only */}
        {TOOL_GUIDE_IDS.has(guide.id) && (
          <div className="mt-8 bg-[#F1EFE9] border border-[#E3E0D7] rounded-lg p-5">
            <p className="text-sm text-[#36423B] leading-relaxed">
              <strong className="font-semibold text-[#151D18]">How this page earns:</strong>{' '}
              Some links below are affiliate links. If you buy through them, AI Freelance Kit
              earns a small commission at no extra cost to you. Commissions never decide the
              verdicts — every tool here was tested by the editor on real client work, and
              several recommendations below point to free options. Full disclosure:{' '}
              <a
                href="/disclosure/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/disclosure/');
                }}
                className="font-semibold text-[#143625] underline underline-offset-4 hover:text-[#2E6645]"
              >
                Affiliate Disclosure
              </a>
              .
            </p>
          </div>
        )}

        {/* Core Field Rule */}
        <div className="my-8 bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg p-6">
          <p className="text-xs font-semibold text-[#2E6645] mb-1.5">
            Core field rule
          </p>
          <p className="text-base text-[#151D18] leading-relaxed font-medium">
            {guide.takeaway}
          </p>
        </div>

        {/* Context Section */}
        {detail && (
          <section className="space-y-4 mb-12">
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#151D18] tracking-tight">
              {detail.contextHeading}
            </h2>
            {detail.contextParagraphs.map((para) => (
              <p key={para} className="text-base text-[#36423B] leading-[1.75]">
                {para}
              </p>
            ))}
          </section>
        )}

        {/* Deep Editorial Sections (Money Pages) */}
        {detail?.sections && detail.sections.length > 0 && (
          <div className="space-y-12 mb-12">
            {detail.sections.map((sec) => (
              <section key={sec.heading} className="space-y-4">
                <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#151D18] tracking-tight">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((para) => (
                  <p key={para} className="text-base text-[#36423B] leading-[1.75]">
                    {para}
                  </p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="pt-2 space-y-3 border-t border-[#E3E0D7]">
                    {sec.bullets.map((bullet) => (
                      <li
                        key={bullet.lead}
                        className="text-sm sm:text-base text-[#36423B] leading-relaxed flex items-start gap-2.5"
                      >
                        <span
                          className="font-mono text-xs text-[#2E6645] pt-1.5 shrink-0"
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>
                          <strong className="font-semibold text-[#151D18]">{bullet.lead}</strong>{' '}
                          {bullet.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        )}

        {/* Screenshot-Worthy Operational Reference Table */}
        {detail?.referenceTable && (
          <section className="mb-12" data-testid="guide-reference-table">
            <h2 className="font-editorial text-2xl font-medium text-[#151D18] mb-2">
              {detail.referenceTable.heading}
            </h2>
            {detail.referenceTable.caption && (
              <p className="text-sm text-[#4E5B53] mb-4">{detail.referenceTable.caption}</p>
            )}
            <div className="bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[540px]">
                  <thead>
                    <tr className="bg-[#F1EFE9] border-b border-[#E3E0D7]">
                      {detail.referenceTable.columns.map((col) => (
                        <th
                          key={col}
                          scope="col"
                          className="py-3 px-4 text-xs font-semibold text-[#151D18] whitespace-nowrap"
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E3E0D7] text-sm">
                    {detail.referenceTable.rows.map((row) => (
                      <tr key={row[0]} className="align-top">
                        {row.map((cell, cellIdx) => {
                          const cellHref = detail.referenceTable.links?.[cell];
                          return (
                            <td
                              key={`${row[0]}-${cellIdx}`}
                              className={`py-3.5 px-4 leading-relaxed ${
                                cellIdx === 0
                                  ? 'font-semibold text-[#151D18] whitespace-nowrap'
                                  : 'text-[#36423B]'
                              }`}
                            >
                              {cellHref ? (
                                <a
                                  href={cellHref}
                                  target="_blank"
                                  rel="noopener"
                                  className="font-semibold text-[#143625] underline underline-offset-4 decoration-[#2E6645]/40 hover:decoration-[#143625] transition-colors"
                                >
                                  {cell}
                                </a>
                              ) : (
                                cell
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* Before vs After Field Comparison */}
        {detail && (
          <section className="mb-12">
            <h2 className="font-editorial text-2xl font-medium text-[#151D18] mb-5">
              Before and after on a real client brief
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg p-6 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#8A4A3D] mb-2">
                    Before · {detail.beforeExample.label}
                  </p>
                  <p className="text-sm text-[#4E5B53] leading-relaxed italic">
                    {detail.beforeExample.text}
                  </p>
                </div>
                <p className="text-xs text-[#6D7A72] pt-3 border-t border-[#E3E0D7]">
                  <span className="font-semibold text-[#151D18]">Why it fails:</span>{' '}
                  {detail.beforeExample.whyItFails}
                </p>
              </div>

              <div className="bg-[#FFFFFF] border border-[#2E6645]/40 rounded-lg p-6 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#2E6645] mb-2">
                    After · {detail.afterExample.label}
                  </p>
                  <p className="text-sm text-[#151D18] leading-relaxed font-medium">
                    {detail.afterExample.text}
                  </p>
                </div>
                <p className="text-xs text-[#4E5B53] pt-3 border-t border-[#E3E0D7]">
                  <span className="font-semibold text-[#151D18]">Why it works:</span>{' '}
                  {detail.afterExample.whyItWins}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Copy-Paste Prompt / Script Blocks */}
        <section className="mb-12 space-y-6">
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#151D18]">
              {detail?.promptsHeading ?? 'Copy-paste prompts'}
            </h2>
            <p className="text-sm text-[#4E5B53] mt-1">
              {detail?.promptsSubheading ??
                'Paste into ChatGPT, Claude, or Gemini, replace the bracketed details, and edit one line in your own voice.'}
            </p>
          </div>

          {(detail?.prompts ?? [
            {
              label: guide.samplePromptLabel,
              whenToUse: 'Ready to paste directly into your workflow.',
              prompt: guide.samplePrompt,
            },
          ]).map((block, index) => (
            <div
              key={block.label}
              className="bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg overflow-hidden"
            >
              <div className="px-5 py-3.5 bg-[#F1EFE9] border-b border-[#E3E0D7] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#151D18]">{block.label}</p>
                  <p className="text-xs text-[#6D7A72] mt-0.5">{block.whenToUse}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(block.prompt, index)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#F8F7F4] bg-[#143625] rounded-md hover:bg-[#1D4A33] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedIndex === index ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{detail?.copyLabel ?? 'Copy prompt'}</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-5 sm:p-6 font-mono text-[13px] sm:text-sm leading-7 text-[#151D18] whitespace-pre-wrap break-words">
                {block.prompt}
              </pre>
            </div>
          ))}
        </section>

        {/* Focused 3-Question Editorial FAQ */}
        {detail?.faqs && detail.faqs.length > 0 && (
          <section className="mb-12 pt-8 border-t border-[#E3E0D7]" data-testid="guide-faqs">
            <h2 className="font-editorial text-2xl font-medium text-[#151D18] mb-5">
              Common questions
            </h2>
            <dl className="divide-y divide-[#E3E0D7]">
              {detail.faqs.map((faq) => (
                <div key={faq.question} className="py-5 first:pt-0 last:pb-0">
                  <dt className="text-base font-semibold text-[#151D18] mb-2">{faq.question}</dt>
                  <dd className="text-sm sm:text-base text-[#36423B] leading-[1.7]">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* Contextual Related Guides (Max 3–4 Live Links) */}
        {detail?.relatedGuides && detail.relatedGuides.length > 0 && (
          <section className="mb-12 pt-8 border-t border-[#E3E0D7]">
            <h2 className="font-editorial text-xl font-medium text-[#151D18] mb-4">
              Related guides in this workflow
            </h2>
            <ul className="space-y-3">
              {detail.relatedGuides.map((rel) => (
                <li key={rel.slug} className="text-sm sm:text-base text-[#36423B] leading-relaxed">
                  <a
                    href={rel.slug}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(rel.slug);
                    }}
                    className="font-semibold text-[#143625] underline underline-offset-4 decoration-[#2E6645]/40 hover:decoration-[#143625] transition-colors"
                  >
                    {rel.anchor}
                  </a>
                  <span aria-hidden="true" className="mx-2 text-[#849088]">
                    —
                  </span>
                  <span>{rel.note}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Field Checklist (Clean Ending — No Fluffy Conclusion Section) */}
        {detail && (
          <section className="mb-14 pt-8 border-t border-[#E3E0D7]">
            <h2 className="font-editorial text-2xl font-medium text-[#151D18] mb-4">
              Before you hit send
            </h2>
            <ol className="space-y-3 text-sm sm:text-base text-[#36423B]">
              {detail.fieldChecklist.map((item, idx) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="font-mono text-xs text-[#6D7A72] pt-1 tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Email capture — end of guide */}
        <div className="mb-14">
          <EmailCapture variant="embedded" />
        </div>

        {/* Prev / Next Editorial Guide Navigation */}
        <nav
          aria-label="Adjacent guides"
          className="pt-8 border-t border-[#E3E0D7] grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prevGuide ? (
            <button
              type="button"
              onClick={() => onNavigate(prevGuide.slug)}
              className="text-left p-5 bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg hover:border-[#2E6645]/60 transition-colors cursor-pointer group"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[#6D7A72] mb-1">
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                Previous guide
              </span>
              <span className="block text-sm font-semibold text-[#151D18] group-hover:text-[#2E6645] transition-colors">
                {prevGuide.title}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextGuide && (
            <button
              type="button"
              onClick={() => onNavigate(nextGuide.slug)}
              className="text-left sm:text-right p-5 bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg hover:border-[#2E6645]/60 transition-colors cursor-pointer group"
            >
              <span className="inline-flex items-center sm:justify-end gap-1.5 text-xs text-[#6D7A72] mb-1">
                Next guide
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span className="block text-sm font-semibold text-[#151D18] group-hover:text-[#2E6645] transition-colors">
                {nextGuide.title}
              </span>
            </button>
          )}
        </nav>
      </div>
    </article>
  );
}
