import { useState } from 'react';
import { ChevronDown, NotebookPen } from 'lucide-react';
import { FAQ_ITEMS } from '../data/kitContent';
import { EmailCapture } from './EmailCapture';

const NOTEBOOK_IMAGE = '/src/assets/images/editorial_notebook_detail_1795166902511.jpg';

interface NavigationProps {
  onNavigate: (path: string, hash?: string) => void;
}

export function EditorialFaqSection({ onNavigate }: NavigationProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="faq" className="py-16 lg:py-24 border-b border-[#E3E0D7]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left column: Human Author Proof & Notebook Image */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#2E6645] mb-2">
                05. Editorial Method
              </p>
              <h2 className="font-editorial text-3xl font-medium tracking-tight text-[#151D18]">
                Written in a notebook, tested on live client briefs.
              </h2>
            </div>

            <figure className="bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg overflow-hidden">
              <div className="aspect-[16/9] bg-[#ECEAE3]">
                {!imgFailed ? (
                  <img
                    src={NOTEBOOK_IMAGE}
                    alt="Open field notebook with a project timeline sketch and pricing breakdown beside a brass pen on travertine"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-[#4E5B53] p-6">
                    <NotebookPen className="w-7 h-7 text-[#2E6645] mb-2" aria-hidden="true" />
                    <span className="text-xs">Field notebook pricing & timeline notes</span>
                  </div>
                )}
              </div>
              <figcaption className="px-5 py-3.5 text-xs text-[#4E5B53] border-t border-[#E3E0D7]">
                Each prompt is revised or deleted if it produces generic copy that gets ignored.
              </figcaption>
            </figure>

            <div className="pt-2 space-y-2">
              <p className="text-sm font-semibold text-[#151D18]">
                Zhiwar Darogar, Editor, AI Freelance Kit. Based in Sofia, Bulgaria.{' '}
                <a
                  href="/fa/author/zhiwar-darogar/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/fa/author/zhiwar-darogar/');
                  }}
                  className="underline underline-offset-4 hover:text-[#2E6645]"
                  lang="fa"
                >
                  ژیوار دروگر
                </a>
              </p>
              <p className="text-sm text-[#4E5B53] leading-relaxed">
                Independent writer and builder documenting the exact prompts, pricing structures,
                and email ladders that survive contact with real clients.{' '}
                <a
                  href="/about/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about/');
                  }}
                  className="font-semibold text-[#143625] underline underline-offset-4 hover:text-[#2E6645]"
                >
                  Read how every prompt is tested
                </a>
                .
              </p>
            </div>
          </div>

          {/* Right column: Straight Answers Accordion */}
          <div className="lg:col-span-7">
            <h2 className="font-editorial text-3xl font-medium tracking-tight text-[#151D18] mb-6">
              Straight answers
            </h2>

            <div className="border-t border-[#E3E0D7] divide-y divide-[#E3E0D7]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      className="w-full py-5 text-left flex items-center justify-between gap-6 cursor-pointer group"
                    >
                      <span className="text-base sm:text-lg font-medium text-[#151D18] group-hover:text-[#2E6645] transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#6D7A72] shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#143625]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-6 pr-8">
                        <p className="text-sm sm:text-base text-[#4E5B53] leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter({ onNavigate }: NavigationProps) {
  const linkClick = (path: string, hash?: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(path, hash);
  };

  return (
    <footer className="bg-[#132219] text-[#C4D1C8] py-14">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <EmailCapture variant="footer" />
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#25382C]">
          <div className="md:col-span-5 space-y-3">
            <a
              href="/"
              onClick={linkClick('/')}
              className="inline-block font-editorial text-2xl font-medium text-[#FFFFFF]"
            >
              AI Freelance Kit
            </a>
            <p className="text-sm leading-relaxed text-[#B0C0B5] max-w-[44ch]">
              Real tests, no fluff. Copy-paste prompts and honestly tested AI tools for solo
              freelancers — every prompt copies free, no account needed.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-4">
            <p className="text-xs font-semibold text-[#FFFFFF] mb-3">Library</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/#workbench"
                  onClick={linkClick('/', 'workbench')}
                  className="text-[#C4D1C8] hover:text-[#FFFFFF] transition-colors"
                >
                  Live Prompt Workbench
                </a>
              </li>
              <li>
                <a
                  href="/#guides"
                  onClick={linkClick('/', 'guides')}
                  className="text-[#C4D1C8] hover:text-[#FFFFFF] transition-colors"
                >
                  All 19 Task Guides
                </a>
              </li>
              <li>
                <a
                  href="/ai-glossary/"
                  onClick={linkClick('/ai-glossary/')}
                  className="text-[#C4D1C8] hover:text-[#FFFFFF] transition-colors"
                >
                  AI Glossary
                </a>
              </li>
              <li>
                <a
                  href="/#rate-check"
                  onClick={linkClick('/', 'rate-check')}
                  className="text-[#C4D1C8] hover:text-[#FFFFFF] transition-colors"
                >
                  Fixed-Fee Rate Calculator
                </a>
              </li>
              <li>
                <a
                  href="/about/"
                  onClick={linkClick('/about/')}
                  className="text-[#C4D1C8] hover:text-[#FFFFFF] transition-colors"
                >
                  About & Testing Method
                </a>
              </li>
              <li>
                <a
                  href="/author/zhiwar-darogar/"
                  onClick={linkClick('/author/zhiwar-darogar/')}
                  className="text-[#C4D1C8] hover:text-[#FFFFFF] transition-colors"
                >
                  Author: Zhiwar Darogar, Sofia, Bulgaria
                </a>
              </li>
              <li>
                <a
                  href="/fa/author/zhiwar-darogar/"
                  onClick={linkClick('/fa/author/zhiwar-darogar/')}
                  className="text-[#C4D1C8] hover:text-[#FFFFFF] transition-colors"
                  lang="fa"
                >
                  ژیوار دروگر
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold text-[#FFFFFF]">Start right now</p>
            <p className="text-xs text-[#9EB0A4] leading-relaxed">
              19 guides · 100% free · No account needed
            </p>
            <a
              href="/ai-prompts-for-freelance-proposal-writing/"
              onClick={linkClick('/ai-prompts-for-freelance-proposal-writing/')}
              className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-[#132219] bg-[#F8F7F4] rounded-md hover:bg-[#E7E5DE] transition-colors whitespace-nowrap"
            >
              Start with proposals
            </a>
            <ul className="space-y-2 pt-2 text-sm">
              <li>
                <a
                  href="/toronto-persian-immigration-ai-visibility/"
                  onClick={linkClick('/toronto-persian-immigration-ai-visibility/')}
                  className="text-[#C4D1C8] hover:text-[#FFFFFF] transition-colors"
                >
                  Toronto Persian AI Visibility Sprint
                </a>
              </li>
              <li>
                <a
                  href="/best-immigration-lawyer-toronto-persian-clients/"
                  onClick={linkClick('/best-immigration-lawyer-toronto-persian-clients/')}
                  className="text-[#C4D1C8] hover:text-[#FFFFFF] transition-colors"
                >
                  Best immigration lawyer in Toronto: Persian searches
                </a>
              </li>
              <li>
                <a
                  href="/fa/best-immigration-lawyer-toronto-persian-clients/"
                  onClick={linkClick('/fa/best-immigration-lawyer-toronto-persian-clients/')}
                  className="text-[#C4D1C8] hover:text-[#FFFFFF] transition-colors"
                  lang="fa"
                >
                  بهترین وکیل مهاجرت در تورنتو
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#899E90]">
          <p>© 2026 AI Freelance Kit · Independent field manual by Zhiwar Darogar, based in Sofia, Bulgaria</p>
          <div className="flex items-center gap-4">
            <a
              href="/privacy-policy/"
              onClick={linkClick('/privacy-policy/')}
              className="hover:text-[#FFFFFF] transition-colors"
            >
              Privacy
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/terms/"
              onClick={linkClick('/terms/')}
              className="hover:text-[#FFFFFF] transition-colors"
            >
              Terms
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/disclosure/"
              onClick={linkClick('/disclosure/')}
              className="hover:text-[#FFFFFF] transition-colors"
            >
              Affiliate Disclosure
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
