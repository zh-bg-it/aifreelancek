import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';

interface HeroSectionProps {
  onStartProposals: () => void;
}

const HERO_IMAGE = '/src/assets/images/hero_editorial_desk_1795166902687.jpg';

export function HeroSection({ onStartProposals }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="top" className="pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-[#E3E0D7]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left editorial proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium tracking-wide text-[#4E5B53] mb-6">
                <span>Field-tested by Zhiwar Darogar</span>
                <span aria-hidden="true" className="text-[#B8B3A7]">·</span>
                <span>19 task guides</span>
                <span aria-hidden="true" className="hidden sm:inline text-[#B8B3A7]">·</span>
                <span className="hidden sm:inline">Free, no signup</span>
              </p>

              <h1
                className="font-editorial text-[#151D18] font-medium tracking-[-0.025em] leading-[1.06] mb-6"
                style={{
                  fontSize: 'clamp(2.5rem, 4.4vw, 3.85rem)',
                  textWrap: 'balance',
                }}
              >
                Prompts that win real freelance work.
              </h1>

              <p className="text-base sm:text-lg text-[#4E5B53] leading-relaxed max-w-[54ch] mb-9">
                Copy-paste prompts for client proposals, fixed-fee quotes, follow-ups, and overdue
                invoices. Drafted on paper, tested on live job posts, and edited down until they
                sound like an experienced human—not a chatbot.
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onStartProposals}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#F8F7F4] bg-[#143625] rounded-md hover:bg-[#1D4A33] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Build your first prompt</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#guides"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#151D18] hover:text-[#2E6645] underline underline-offset-4 decoration-[#C8C4B8] hover:decoration-[#2E6645] transition-colors whitespace-nowrap shrink-0"
                >
                  Browse all 19 guides
                </a>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-[#E3E0D7]">
              <p className="text-sm text-[#4E5B53] leading-relaxed">
                <span className="font-semibold text-[#151D18]">No paywall, no drip course.</span>{' '}
                Read the reasoning behind every constraint, copy the prompt straight into your
                model of choice, and send the pitch today.
              </p>
            </div>
          </div>

          {/* Right cohesive documentary photography */}
          <div className="lg:col-span-6 flex flex-col">
            <figure className="flex-1 flex flex-col bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg overflow-hidden">
              <div className="relative flex-1 min-h-[280px] lg:min-h-[420px] bg-[#ECEAE3]">
                {!imgFailed ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Sunlit oak freelance desk with an open linen notebook, matte black pen, closed laptop, and ceramic coffee cup"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover lg:absolute lg:inset-0"
                  />
                ) : (
                  <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-8 text-center bg-[#EFECE5] text-[#4E5B53]">
                    <BookOpen className="w-8 h-8 mb-3 text-[#2E6645]" aria-hidden="true" />
                    <p className="font-editorial text-lg text-[#151D18]">AI Freelance Kit Field Desk</p>
                    <p className="text-xs mt-1">19 tested guides for working freelancers</p>
                  </div>
                )}
              </div>
              <figcaption className="px-5 py-3.5 text-xs text-[#4E5B53] bg-[#FFFFFF] border-t border-[#E3E0D7] flex items-center justify-between gap-4">
                <span>Every prompt starts in a notebook before it is tested on a live brief.</span>
                <span className="font-mono tabular-nums text-[#6D7A72] whitespace-nowrap shrink-0">
                  Updated Nov 2026
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-width 4-column editorial evidence strip cleanly below the hero split */}
        <dl className="mt-12 pt-8 border-t border-[#E3E0D7] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <dt className="text-xs text-[#6D7A72]">Task-specific guides</dt>
            <dd className="mt-1.5 font-editorial text-2xl sm:text-3xl font-medium text-[#151D18] tabular-nums">
              19 guides
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#6D7A72]">Fixed quote vs hourly test</dt>
            <dd className="mt-1.5 font-editorial text-2xl sm:text-3xl font-medium text-[#151D18] tabular-nums">
              $900 won
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#6D7A72]">Opening pitch ceiling</dt>
            <dd className="mt-1.5 font-editorial text-2xl sm:text-3xl font-medium text-[#151D18] tabular-nums">
              40 words
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#6D7A72]">Account or email required</dt>
            <dd className="mt-1.5 font-editorial text-2xl sm:text-3xl font-medium text-[#151D18] tabular-nums">
              0 signups
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
