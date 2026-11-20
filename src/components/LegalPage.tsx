import { ArrowLeft } from 'lucide-react';

interface LegalPageProps {
  page: 'privacy' | 'terms' | 'disclosure';
  onNavigate: (path: string, hash?: string) => void;
}

const LEGAL_COPY = {
  privacy: {
    kicker: 'Site Policy',
    title: 'Privacy Policy',
    updated: 'Updated November 2026',
    sections: [
      {
        heading: 'Zero accounts, zero email harvesting',
        body: 'AI Freelance Kit does not require registration, login, or newsletter signups. Text you type into the Live Prompt Workbench or Fixed-Fee Rate Sanity Check runs strictly inside your own browser and is never sent to or stored on our servers.',
      },
      {
        heading: 'Cookies and server logs',
        body: 'Standard web server logs record basic technical metadata (such as HTTP status codes and page paths) for security and uptime maintenance. We do not run behavioral ad trackers, retargeting pixels, or third-party data brokers.',
      },
      {
        heading: 'External links',
        body: 'Tool comparison guides may link to external software vendors. Once you leave aifreelancekit.com, that vendor’s own privacy policy governs your visit.',
      },
    ],
  },
  terms: {
    kicker: 'Site Policy',
    title: 'Terms of Use',
    updated: 'Updated November 2026',
    sections: [
      {
        heading: 'Free use of prompts in your client work',
        body: 'You are welcome to copy, adapt, and use every prompt, email script, and quote format on AI Freelance Kit for your own freelance and agency projects without attribution.',
      },
      {
        heading: 'No republishing as a paid pack',
        body: 'Please do not scrape, re-package, or resell the full text of these guides as a paid course, PDF bundle, or competing prompt directory without written permission.',
      },
      {
        heading: 'Practical guidance, not legal advice',
        body: 'Contract scope and overdue-invoice guides share plain-English business practices that work for solo freelancers, not formal legal representation. Consult a qualified attorney in your jurisdiction for custom legal contracts.',
      },
    ],
  },
  disclosure: {
    kicker: 'Editorial Independence',
    title: 'Affiliate Disclosure',
    updated: 'Updated November 2026',
    sections: [
      {
        heading: 'How this site stays 100% free',
        body: 'Some software and tool links inside our tool comparison guides are affiliate links. If you subscribe to a tool through one of those links, AI Freelance Kit may earn a small referral commission at zero extra cost to you.',
      },
      {
        heading: 'Testing integrity comes first',
        body: 'Affiliate payouts never decide rankings or recommendations. Every tool review is scored on real freelance deliverables—and when a plain prompt in a standard chat model outperforms a high-commission wrapper, we say so plainly.',
      },
    ],
  },
};

export function LegalPage({ page, onNavigate }: LegalPageProps) {
  const content = LEGAL_COPY[page];

  return (
    <article className="py-12 lg:py-16">
      <div className="max-w-[740px] mx-auto px-6 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4E5B53] hover:text-[#143625] mb-8 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Back to overview
        </button>

        <header className="pb-8 border-b border-[#E3E0D7]">
          <p className="text-xs font-medium text-[#2E6645] mb-2">{content.kicker}</p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-[#151D18]">
            {content.title}
          </h1>
          <p className="mt-3 text-xs text-[#6D7A72] tabular-nums">{content.updated}</p>
        </header>

        <div className="mt-8 space-y-8">
          {content.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2.5">
              <h2 className="font-editorial text-xl font-medium text-[#151D18]">
                {sec.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#36423B] leading-relaxed">
                {sec.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
