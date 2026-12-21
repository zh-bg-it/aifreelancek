import { useCallback, useEffect, useState } from 'react';
import type { GuideItem } from './data/kitContent';
import { normalizePath, resolveRoute } from './utils/router';
import { getRouteSeo, SITE_ORIGIN } from './utils/seo';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PromptWorkbench } from './components/PromptWorkbench';
import { EmailCapture } from './components/EmailCapture';
import { GuideDirectory } from './components/GuideDirectory';
import { CaseStudyLedger } from './components/CaseStudyLedger';
import { RateSanityCheck } from './components/RateSanityCheck';
import { EditorialFaqSection, SiteFooter } from './components/EditorialFaqFooter';
import { GuideArticlePage } from './components/GuideArticlePage';
import { GlossaryPage } from './components/GlossaryPage';
import { AboutPage } from './components/AboutPage';
import { AuthorPage } from './components/AuthorPage';
import { PortfolioPage } from './components/PortfolioPage';
import { LegalPage } from './components/LegalPage';
import { BestLawyerArticle, TorontoVisibilityArticle, TorontoVisibilityLanding } from './components/TorontoVisibilityPages';

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps) {
  const [pathname, setPathname] = useState<string>(
    () => initialPath ?? (typeof window !== 'undefined' ? window.location.pathname || '/' : '/')
  );
  const route = resolveRoute(pathname);

  useEffect(() => {
    const activeOrigin =
      window.location.hostname === 'aifreelancekit.com' ||
      window.location.hostname === 'www.aifreelancekit.com'
        ? SITE_ORIGIN
        : window.location.origin;
    const seo = getRouteSeo(route, activeOrigin);

    document.title = seo.title;
    upsertMeta('name', 'description', seo.description);
    upsertMeta('property', 'og:type', seo.ogType);
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', seo.canonicalUrl);
    upsertMeta('property', 'og:image', seo.ogImage);
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', seo.ogImage);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', seo.canonicalUrl);

    let jsonLdScript = document.getElementById('route-jsonld');
    if (!jsonLdScript) {
      jsonLdScript = document.createElement('script');
      jsonLdScript.id = 'route-jsonld';
      jsonLdScript.setAttribute('type', 'application/ld+json');
      document.head.appendChild(jsonLdScript);
    }
    jsonLdScript.textContent = JSON.stringify(seo.jsonLd);

    document.documentElement.lang = seo.lang;
    document.documentElement.dir = seo.lang === 'fa' ? 'rtl' : 'ltr';
    document.head
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((el) => el.remove());
    for (const alt of seo.alternates) {
      const link = document.createElement('link');
      link.setAttribute('rel', 'alternate');
      link.setAttribute('hreflang', alt.hreflang);
      link.setAttribute('href', alt.href);
      document.head.appendChild(link);
    }
  }, [route]);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((targetPath: string, hash?: string) => {
    const normalizedTarget = normalizePath(targetPath);
    const currentNormalized = normalizePath(window.location.pathname || '/');
    const url = hash ? `${normalizedTarget}#${hash}` : normalizedTarget;

    if (normalizedTarget !== currentNormalized) {
      window.history.pushState({}, '', url);
      setPathname(normalizedTarget);
    } else if (hash) {
      window.history.replaceState({}, '', url);
    }

    if (hash) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleSelectGuide = useCallback(
    (guide: GuideItem) => {
      navigate(guide.slug);
    },
    [navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#151D18]">
      {route.type !== 'toronto-visibility' && <Header currentRoute={route} onNavigate={navigate} />}

      <main className="flex-1">
        {route.type === 'home' && (
          <>
            <HeroSection onStartProposals={() => navigate('/', 'workbench')} />
            <PromptWorkbench />
            <EmailCapture />
            <GuideDirectory onSelectGuide={handleSelectGuide} />
            <CaseStudyLedger />
            <RateSanityCheck />
            <EditorialFaqSection onNavigate={navigate} />
          </>
        )}

        {route.type === 'guide' && (
          <GuideArticlePage guide={route.guide} onNavigate={navigate} />
        )}

        {route.type === 'glossary' && <GlossaryPage onNavigate={navigate} />}

        {route.type === 'about' && <AboutPage onNavigate={navigate} />}

        {route.type === 'author' && <AuthorPage lang={route.lang} onNavigate={navigate} />}

        {route.type === 'portfolio' && <PortfolioPage onNavigate={navigate} />}

        {route.type === 'legal' && <LegalPage page={route.page} onNavigate={navigate} />}

        {route.type === 'toronto-visibility' && <TorontoVisibilityLanding lang={route.lang} />}

        {route.type === 'toronto-visibility-article' && <TorontoVisibilityArticle lang={route.lang} />}

        {route.type === 'best-lawyer-article' && <BestLawyerArticle lang={route.lang} />}
      </main>

      {route.type !== 'toronto-visibility' && route.type !== 'portfolio' && <SiteFooter onNavigate={navigate} />}
    </div>
  );
}
