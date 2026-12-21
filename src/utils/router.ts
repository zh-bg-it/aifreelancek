import { GUIDES, type GuideItem } from '../data/kitContent';

export type AppRoute =
  | { type: 'home' }
  | { type: 'guide'; guide: GuideItem }
  | { type: 'glossary' }
  | { type: 'about' }
  | { type: 'author'; lang: 'en' | 'fa' }
  | { type: 'portfolio' }
  | { type: 'legal'; page: 'privacy' | 'terms' | 'disclosure' }
  | { type: 'toronto-visibility'; lang: 'en' | 'fa' }
  | { type: 'toronto-visibility-article'; lang: 'en' | 'fa' }
  | { type: 'best-lawyer-article'; lang: 'en' | 'fa' };

export function normalizePath(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0].trim().toLowerCase();
  if (!clean || clean === '/') return '/';
  return clean.endsWith('/') ? clean : `${clean}/`;
}

export function resolveRoute(pathname: string): AppRoute {
  const path = normalizePath(pathname);

  if (path === '/' || path === '/category/guides/' || path === '/rate-calculator/') {
    return { type: 'home' };
  }

  if (path === '/ai-glossary/' || path === '/glossary/') {
    return { type: 'glossary' };
  }

  if (path === '/about/') {
    return { type: 'about' };
  }

  if (path === '/author/zhiwar-darogar/') {
    return { type: 'author', lang: 'en' };
  }

  if (path === '/fa/author/zhiwar-darogar/') {
    return { type: 'author', lang: 'fa' };
  }

  if (path === '/portfolio/') {
    return { type: 'portfolio' };
  }

  if (path === '/toronto-persian-immigration-ai-visibility/') {
    return { type: 'toronto-visibility', lang: 'en' };
  }

  if (path === '/fa/toronto-persian-immigration-ai-visibility/') {
    return { type: 'toronto-visibility', lang: 'fa' };
  }

  if (path === '/how-persian-speaking-clients-find-toronto-immigration-lawyers/') {
    return { type: 'toronto-visibility-article', lang: 'en' };
  }

  if (path === '/fa/how-persian-speaking-clients-find-toronto-immigration-lawyers/') {
    return { type: 'toronto-visibility-article', lang: 'fa' };
  }

  if (path === '/best-immigration-lawyer-toronto-persian-clients/') {
    return { type: 'best-lawyer-article', lang: 'en' };
  }

  if (path === '/fa/best-immigration-lawyer-toronto-persian-clients/') {
    return { type: 'best-lawyer-article', lang: 'fa' };
  }

  if (path === '/privacy-policy/' || path === '/privacy/') {
    return { type: 'legal', page: 'privacy' };
  }

  if (path === '/terms/') {
    return { type: 'legal', page: 'terms' };
  }

  if (path === '/disclosure/') {
    return { type: 'legal', page: 'disclosure' };
  }

  const matchedGuide = GUIDES.find((g) => normalizePath(g.slug) === path);
  if (matchedGuide) {
    return { type: 'guide', guide: matchedGuide };
  }

  return { type: 'home' };
}

export function getPageTitle(route: AppRoute): string {
  switch (route.type) {
    case 'home':
      return 'AI Freelance Kit — Prompts for Proposals & Pricing';
    case 'guide':
      return `${route.guide.title} | AI Freelance Kit`;
    case 'glossary':
      return 'AI Glossary for Freelancers | AI Freelance Kit';
    case 'about':
      return 'About & Editorial Method | AI Freelance Kit';
    case 'portfolio':
      return 'Portfolio | Zhiwar Darogar';
    case 'author':
      return route.lang === 'fa'
        ? 'ژیوار دروگر | توسعه دهنده ارشد وب، متخصص سئو و اتوماسیون و پرامپت هوش مصنوعی'
        : 'Zhiwar Darogar | Lead Web Developer, SEO & AI Automation & Prompt Specialist';
    case 'toronto-visibility':
      return route.lang === 'fa'
        ? 'مهاجرت به کانادا؛ دیده شدن دفتر مهاجرت تورنتو | AI Freelance Kit'
        : 'Persian AI Visibility for Toronto Lawyers | AI Freelance Kit';
    case 'toronto-visibility-article':
      return route.lang === 'fa'
        ? 'مهاجرت به کانادا؛ مشتری وکیلش را چطور پیدا می کند؟ | AI Freelance Kit'
        : 'How Persian Clients Find a Toronto Lawyer | AI Freelance Kit';
    case 'best-lawyer-article':
      return route.lang === 'fa'
        ? 'بهترین وکیل مهاجرت در تورنتو؛ مشتری فارسی زبان چه جستجو می کند؟'
        : 'Best Immigration Lawyer in Toronto | AI Freelance Kit';
    case 'legal': {
      const names = {
        privacy: 'Privacy Policy',
        terms: 'Terms of Use',
        disclosure: 'Affiliate Disclosure',
      };
      return `${names[route.page]} | AI Freelance Kit`;
    }
  }
}
