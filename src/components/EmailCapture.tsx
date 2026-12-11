import { Check } from 'lucide-react';
import { EMAIL_FORM_ACTION_URL } from '../data/pagesContent';

interface EmailCaptureProps {
  variant?: 'section' | 'embedded' | 'footer';
}

const PACK_BULLETS = [
  '7 proposal prompts with word caps that force clarity — including the 40-word opening clients actually reply to.',
  'Fixed-quote wording, follow-up lines, and the 4-email invoice ladder, word for word.',
  'No course, no drip sequence. One PDF, plus a short email when a new guide or field test is published.',
];


/**
 * Email capture for the free Proposal Prompt Pack.
 * The signup target lives in EMAIL_FORM_ACTION_URL (src/data/pagesContent.ts).
 * While that URL is empty this renders an honest "opening shortly" state —
 * no email field, no fake signup.
 */
export function EmailCapture({ variant = 'section' }: EmailCaptureProps) {
  const isFooter = variant === 'footer';
  const hasFormUrl = EMAIL_FORM_ACTION_URL.trim().length > 0;
  const HeadingTag = isFooter ? 'h3' : 'h2';

  const content = (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6">
        <p className={`text-xs font-medium mb-2 ${isFooter ? 'text-[#9EB0A4]' : 'text-[#2E6645]'}`}>
          Free PDF
        </p>
        <HeadingTag
          className={`font-editorial text-2xl sm:text-3xl font-medium tracking-tight ${
            isFooter ? 'text-[#FFFFFF]' : 'text-[#151D18]'
          }`}
        >
          The Proposal Prompt Pack — free
        </HeadingTag>
        <p
          className={`mt-3 text-sm sm:text-base leading-relaxed ${
            isFooter ? 'text-[#B0C0B5]' : 'text-[#4E5B53]'
          }`}
        >
          The exact prompts behind this site's guides, in one PDF you can copy from. Tested on
          live client work, edited down until they sound like a person.
        </p>
      </div>

      <div className="lg:col-span-6 space-y-5">
        <ul className="space-y-2.5">
          {PACK_BULLETS.map((bullet) => (
            <li
              key={bullet}
              className={`text-sm leading-relaxed flex items-start gap-2.5 ${
                isFooter ? 'text-[#C4D1C8]' : 'text-[#36423B]'
              }`}
            >
              <Check
                className={`w-4 h-4 mt-0.5 shrink-0 ${isFooter ? 'text-[#9EB0A4]' : 'text-[#2E6645]'}`}
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div>
          {hasFormUrl ? (
            <a
              href={EMAIL_FORM_ACTION_URL}
              target="_blank"
              rel="noopener"
              className={`inline-flex items-center justify-center px-5 py-3 text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                isFooter
                  ? 'text-[#132219] bg-[#F8F7F4] hover:bg-[#E7E5DE]'
                  : 'text-[#F8F7F4] bg-[#143625] hover:bg-[#1D4A33]'
              }`}
            >
              Get the free Proposal Prompt Pack
            </a>
          ) : (
            <>
              <button
                type="button"
                disabled
                aria-disabled="true"
                className={`inline-flex items-center justify-center px-5 py-3 text-sm font-semibold rounded-md whitespace-nowrap cursor-not-allowed opacity-60 ${
                  isFooter ? 'text-[#132219] bg-[#F8F7F4]' : 'text-[#F8F7F4] bg-[#143625]'
                }`}
              >
                Get the free Proposal Prompt Pack
              </button>
              <p className={`mt-2.5 text-xs leading-relaxed ${isFooter ? 'text-[#9EB0A4]' : 'text-[#6D7A72]'}`}>
                Pack signup opens shortly. Until then, every prompt in the pack is already free
                in the guides on this site — no email needed to read or copy them.
              </p>
            </>
          )}
          {hasFormUrl && (
            <p className={`mt-2.5 text-xs leading-relaxed ${isFooter ? 'text-[#9EB0A4]' : 'text-[#6D7A72]'}`}>
              One email when the pack is updated or a new field test drops. Unsubscribe anytime.
              No spam — the pack is the point.
            </p>
          )}
        </div>
      </div>
    </div>
  );

  if (variant === 'footer') {
    return <div className="pb-10 mb-10 border-b border-[#25382C]">{content}</div>;
  }

  if (variant === 'embedded') {
    return (
      <div className="bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg p-6 sm:p-8">{content}</div>
    );
  }

  return (
    <section aria-label="Free Proposal Prompt Pack" className="py-14 lg:py-20 border-b border-[#E3E0D7]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg p-6 sm:p-10">{content}</div>
      </div>
    </section>
  );
}
