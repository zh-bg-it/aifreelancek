import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import type { GuideItem } from '../data/kitContent';

interface GuideDrawerProps {
  guide: GuideItem | null;
  onClose: () => void;
}

export function GuideDrawer({ guide, onClose }: GuideDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
    if (!guide) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [guide, onClose]);

  if (!guide) return null;

  const handleCopyPrompt = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(guide.samplePrompt);
      }
    } catch {
      // Clipboard fallback in restricted iframes
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0F2017]/50 backdrop-blur-[2px]"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="guide-drawer-title"
        className="w-full max-w-2xl bg-[#F8F7F4] h-full overflow-y-auto border-l border-[#E3E0D7] flex flex-col justify-between"
      >
        <div>
          {/* Unified Editorial Top Bar */}
          <div className="sticky top-0 z-10 bg-[#F8F7F4]/95 backdrop-blur-sm px-6 sm:px-8 py-4 border-b border-[#E3E0D7] flex items-center justify-between gap-4">
            <div className="text-xs text-[#4E5B53] flex items-center gap-2">
              <span className="font-semibold text-[#151D18]">{guide.category}</span>
              <span aria-hidden="true">/</span>
              <span>{guide.meta}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{guide.readTime}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close guide reader"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#151D18] hover:bg-[#ECEAE3] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="px-6 sm:px-8 py-8 space-y-8">
            <div>
              <h2
                id="guide-drawer-title"
                className="font-editorial text-2xl sm:text-3xl font-medium text-[#151D18] tracking-tight leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {guide.title}
              </h2>
              <p className="mt-3 text-xs text-[#6D7A72]">
                By Zhiwar Darogar <span aria-hidden="true" className="mx-1.5">·</span> Tested on live client work
              </p>
            </div>

            <p className="text-base text-[#36423B] leading-relaxed">
              {guide.summary}
            </p>

            {/* Key editorial takeaway — clean surface contrast, no thick left bar */}
            <div className="bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg p-5">
              <p className="text-xs font-semibold text-[#2E6645] mb-1.5">
                Core field rule
              </p>
              <p className="text-sm sm:text-base text-[#151D18] leading-relaxed">
                {guide.takeaway}
              </p>
            </div>

            {/* Copyable prompt block */}
            <div className="bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg overflow-hidden">
              <div className="px-5 py-3 bg-[#F1EFE9] border-b border-[#E3E0D7] flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-[#4E5B53]">
                  {guide.samplePromptLabel}
                </span>
                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#F8F7F4] bg-[#143625] rounded-md hover:bg-[#1D4A33] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy prompt</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-5 font-mono text-xs sm:text-[13px] leading-6 text-[#151D18] whitespace-pre-wrap break-words">
                {guide.samplePrompt}
              </pre>
            </div>
          </div>
        </div>

        <div className="px-6 sm:px-8 py-5 bg-[#FFFFFF] border-t border-[#E3E0D7] flex flex-wrap items-center justify-between gap-4">
          <a
            href={guide.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#143625] hover:text-[#2E6645] underline underline-offset-4"
          >
            <span>Read full guide on aifreelancekit.com</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-[#4E5B53] hover:text-[#151D18] transition-colors cursor-pointer"
          >
            Done reading
          </button>
        </div>
      </div>
    </div>
  );
}
