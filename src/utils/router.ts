import { GUIDES, type GuideItem } from '../data/kitContent';

export type AppRoute =
  | { type: 'home' }
  | { type: 'guide'; guide: GuideItem }
  | { type: 'glossary' }
  | { type: 'about' }
  | { type: 'legal'; page: 'privacy' | 'terms' | 'disclosure' };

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
      return 'AI Freelance Kit — Field-Tested Prompts for Proposals, Pricing & Client Work';
    case 'guide':
      return `${route.guide.title} | AI Freelance Kit`;
    case 'glossary':
      return 'AI Glossary for Freelancers | AI Freelance Kit';
    case 'about':
      return 'About & Editorial Method | AI Freelance Kit';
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
