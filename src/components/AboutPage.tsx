import { useState } from 'react';
import { ArrowLeft, ArrowRight, NotebookPen } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (path: string, hash?: string) => void;
}

const NOTEBOOK_IMAGE = '/src/assets/images/editorial_notebook_detail_1795166902511.jpg';

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="py-12 lg:py-16">
      <div className="max-w-[820px] mx-auto px-6 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4E5B53] hover:text-[#143625] mb-8 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Back to overview
        </button>

        <header className="pb-8 border-b border-[#E3E0D7]">
          <p className="text-xs font-medium text-[#2E6645] mb-2">About AI Freelance Kit</p>
          <h1
            className="font-editorial text-3xl sm:text-5xl font-medium tracking-tight text-[#151D18] leading-[1.1]"
            style={{ textWrap: 'balance' }}
          >
            Real field notes for working freelancers—zero courses, zero hype.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#4E5B53] leading-relaxed">
            AI Freelance Kit is an independent library written and maintained by{' '}
            <span className="font-semibold text-[#151D18]">Zhiwar Darogar</span>, who is based in
            Sofia, Bulgaria. Every guide on
            this site documents a real freelance bottleneck—pitching, quoting, pushing back on
            scope, or collecting late invoices—and the exact prompts tested against it.
          </p>
        </header>

        <figure className="my-10 bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg overflow-hidden">
          <div className="aspect-[16/9] bg-[#ECEAE3]">
            {!imgFailed ? (
              <img
                src={NOTEBOOK_IMAGE}
                alt="Open field notebook showing a project timeline and pricing breakdown beside a brass pen"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-[#4E5B53] p-8">
                <NotebookPen className="w-7 h-7 text-[#2E6645] mb-2" aria-hidden="true" />
                <span className="text-xs">Notebook testing workflow</span>
              </div>
            )}
          </div>
          <figcaption className="px-5 py-3.5 text-xs text-[#4E5B53] border-t border-[#E3E0D7]">
            Every prompt begins on paper with strict word caps and banned buzzwords before being tested on a live brief.
          </figcaption>
        </figure>

        <div className="space-y-10 text-base text-[#36423B] leading-[1.75]">
          <section className="space-y-3">
            <h2 className="font-editorial text-2xl font-medium text-[#151D18]">
              01. How a prompt makes it into the kit
            </h2>
            <p>
              Most prompt libraries online are scraped or generated in bulk without ever being sent
              to a paying client. Here, a prompt stays published only if it meets three criteria: it
              fits comfortably in a plain email, it removes robotic filler rather than adding it,
              and it has survived at least one real client exchange.
            </p>
            <p>
              When a prompt fails in practice—like persona roleplay prompts or AIDA cold-email
              templates—it gets moved to{' '}
              <button
                type="button"
                onClick={() => onNavigate('/prompt-graveyard/')}
                className="font-semibold text-[#143625] underline underline-offset-4 hover:text-[#2E6645] cursor-pointer"
              >
                The Prompt Graveyard
              </button>{' '}
              so you can see why it was cut.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-editorial text-2xl font-medium text-[#151D18]">
              02. Why everything is free with zero signups
            </h2>
            <p>
              You should not have to hand over an email address or sit through a 7-part funnel just
              to copy a 40-word proposal prompt. Every guide, prompt, and calculator on AI Freelance
              Kit loads directly in the browser with no account wall.
            </p>
            <p>
              To cover hosting and testing subscriptions, some software comparisons contain
              affiliate links. Affiliate programs never influence which tool wins a test—in fact,
              several guides explicitly recommend sticking with a single standard model over higher-paying
              niche wrappers.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-[#E3E0D7] flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/', 'workbench')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#F8F7F4] bg-[#143625] rounded-md hover:bg-[#1D4A33] transition-colors cursor-pointer"
          >
            <span>Open Live Prompt Workbench</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/disclosure/')}
            className="text-sm font-medium text-[#4E5B53] hover:text-[#151D18] underline underline-offset-4 cursor-pointer"
          >
            Read full Affiliate Disclosure
          </button>
        </div>
      </div>
    </article>
  );
}
