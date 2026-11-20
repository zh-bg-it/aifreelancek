import { useState } from 'react';
import { ArrowLeft, Search, X } from 'lucide-react';
import {
  GLOSSARY_TERMS,
  filterGlossaryTerms,
  type GlossaryTerm,
} from '../data/pagesContent';

interface GlossaryPageProps {
  onNavigate: (path: string, hash?: string) => void;
}

const CATEGORIES: Array<GlossaryTerm['category'] | 'All'> = [
  'All',
  'Prompting',
  'Models',
  'Workflow',
  'Risk',
];

export function GlossaryPage({ onNavigate }: GlossaryPageProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<GlossaryTerm['category'] | 'All'>('All');

  const filtered = filterGlossaryTerms(GLOSSARY_TERMS, query).filter(
    (item) => category === 'All' || item.category === category
  );

  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-[1000px] mx-auto px-6 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4E5B53] hover:text-[#143625] mb-8 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Back to overview
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-[#E3E0D7]">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#2E6645] mb-2">Plain-English Reference</p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-medium tracking-tight text-[#151D18]">
              AI Glossary for Freelancers
            </h1>
            <p className="mt-4 text-base text-[#4E5B53] leading-relaxed">
              Twelve terms that actually show up in client work—translated into plain English with
              practical freelance examples and zero textbook jargon.
            </p>
          </div>

          <div className="lg:col-span-5">
            <label htmlFor="glossary-search" className="sr-only">
              Search glossary terms
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#6D7A72] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="glossary-search"
                type="text"
                role="searchbox"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search terms (e.g., hallucination, scope)..."
                className="w-full pl-10 pr-9 py-2.5 text-sm text-[#151D18] bg-[#FFFFFF] border border-[#D8D4C9] rounded-md placeholder:text-[#849088] focus:border-[#2E6645]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear glossary search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6D7A72] hover:text-[#151D18] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter glossary by topic"
          className="flex flex-wrap items-center gap-1.5 py-6 border-b border-[#E3E0D7]"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#143625] text-[#F8F7F4]'
                    : 'bg-[#EFECE5] text-[#4E5B53] hover:text-[#151D18]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg p-10 text-center">
            <p className="font-editorial text-xl text-[#151D18] mb-2">
              No glossary entries match “{query}”
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="mt-3 px-4 py-2 text-sm font-medium text-[#F8F7F4] bg-[#143625] rounded-md hover:bg-[#1D4A33] cursor-pointer"
            >
              Reset filter
            </button>
          </div>
        ) : (
          <dl className="divide-y divide-[#E3E0D7]" data-testid="glossary-list">
            {filtered.map((item) => (
              <div
                key={item.term}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <dt className="md:col-span-4">
                  <span className="block font-editorial text-xl font-medium text-[#151D18]">
                    {item.term}
                  </span>
                  <span className="block text-xs text-[#6D7A72] mt-1">{item.category}</span>
                </dt>
                <dd className="md:col-span-8 space-y-2.5">
                  <p className="text-sm sm:text-base text-[#151D18] leading-relaxed">
                    {item.plainDefinition}
                  </p>
                  <p className="text-sm text-[#4E5B53] leading-relaxed">
                    <span className="font-semibold text-[#2E6645]">In client work:</span>{' '}
                    {item.freelanceExample}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
