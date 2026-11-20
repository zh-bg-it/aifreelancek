import { useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  GUIDE_CATEGORIES,
  GUIDES,
  type GuideCategory,
  type GuideItem,
} from '../data/kitContent';
import { filterGuides } from '../utils/kitLogic';

interface GuideDirectoryProps {
  onSelectGuide: (guide: GuideItem) => void;
}

export function GuideDirectory({ onSelectGuide }: GuideDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<GuideCategory | 'All'>('All');
  const [query, setQuery] = useState('');

  const visibleGuides = filterGuides(GUIDES, selectedCategory, query);

  const groupedCategories =
    selectedCategory === 'All'
      ? GUIDE_CATEGORIES.filter((cat) => visibleGuides.some((g) => g.category === cat))
      : [selectedCategory];

  return (
    <section id="guides" className="py-16 lg:py-24 border-b border-[#E3E0D7]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#2E6645] mb-2">
              02. Field Manual Index
            </p>
            <h2
              className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-[#151D18]"
              style={{ textWrap: 'balance' }}
            >
              Every guide is one real freelance task.
            </h2>
            <p className="mt-3 text-base text-[#4E5B53] max-w-[58ch]">
              Nineteen long-form walkthroughs organized by the order a client job actually happens.
              Open any guide to preview its core prompt in the same distraction-free reading layout.
            </p>
          </div>

          {/* Search input */}
          <div className="lg:col-span-5">
            <label htmlFor="guide-search" className="sr-only">
              Search guides by task or topic
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#6D7A72] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="guide-search"
                type="text"
                role="searchbox"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 19 guides (e.g., Upwork, invoices, negotiation)..."
                className="w-full pl-10 pr-9 py-2.5 text-sm text-[#151D18] bg-[#FFFFFF] border border-[#D8D4C9] rounded-md placeholder:text-[#849088] focus:border-[#2E6645] transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear guide search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6D7A72] hover:text-[#151D18] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs (Functional Controls) */}
        <div
          role="tablist"
          aria-label="Filter guides by category"
          className="flex flex-wrap items-center gap-1.5 pb-6 mb-8 border-b border-[#E3E0D7]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => setSelectedCategory('All')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#143625] text-[#F8F7F4]'
                : 'bg-[#EFECE5] text-[#4E5B53] hover:text-[#151D18]'
            }`}
          >
            All <span className="tabular-nums ml-1 opacity-75">({GUIDES.length})</span>
          </button>

          {GUIDE_CATEGORIES.map((category) => {
            const count = GUIDES.filter((g) => g.category === category).length;
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#143625] text-[#F8F7F4]'
                    : 'bg-[#EFECE5] text-[#4E5B53] hover:text-[#151D18]'
                }`}
              >
                {category} <span className="tabular-nums ml-1 opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Empty state */}
        {visibleGuides.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg p-12 text-center">
            <p className="font-editorial text-xl text-[#151D18] mb-2">
              No guides match “{query}”
            </p>
            <p className="text-sm text-[#4E5B53] mb-6">
              Try a broader term like proposal, pricing, contract, or reset your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setQuery('');
              }}
              className="px-4 py-2 text-sm font-medium text-[#F8F7F4] bg-[#143625] rounded-md hover:bg-[#1D4A33] transition-colors cursor-pointer"
            >
              Show all 19 guides
            </button>
          </div>
        ) : (
          <div className="space-y-9" data-testid="guides-list">
            {groupedCategories.map((category) => {
              const items = visibleGuides.filter((g) => g.category === category);
              if (items.length === 0) return null;

              return (
                <div key={category} className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
                  <div className="lg:col-span-3 pt-1.5">
                    <h3 className="font-editorial text-xl font-medium text-[#151D18]">
                      {category}
                    </h3>
                    <p className="text-xs text-[#6D7A72] mt-1 tabular-nums">
                      {items.length} {items.length === 1 ? 'guide' : 'guides'}
                    </p>
                  </div>

                  <div className="lg:col-span-9 divide-y divide-[#E3E0D7] border-t border-b border-[#E3E0D7]">
                    {items.map((guide) => (
                      <a
                        key={guide.id}
                        href={guide.slug}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectGuide(guide);
                        }}
                        className="w-full text-left py-3.5 sm:py-4 px-2.5 -mx-2.5 rounded-md hover:bg-[#EFECE5]/70 transition-colors duration-150 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6 group cursor-pointer"
                      >
                        <div className="min-w-0">
                          <span className="block text-base font-semibold text-[#151D18] group-hover:text-[#2E6645] transition-colors">
                            {guide.title}
                          </span>
                          <span className="block text-sm text-[#4E5B53] mt-1 line-clamp-1">
                            {guide.summary}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-xs text-[#6D7A72] whitespace-nowrap shrink-0">
                          <span>{guide.meta}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{guide.readTime}</span>
                          <ArrowUpRight
                            className="w-4 h-4 text-[#6D7A72] group-hover:text-[#143625] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
