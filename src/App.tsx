import { useCallback, useEffect, useState } from 'react';
import type { GuideItem } from './data/kitContent';
import { getPageTitle, normalizePath, resolveRoute } from './utils/router';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PromptWorkbench } from './components/PromptWorkbench';
import { GuideDirectory } from './components/GuideDirectory';
import { CaseStudyLedger } from './components/CaseStudyLedger';
import { RateSanityCheck } from './components/RateSanityCheck';
import { EditorialFaqSection, SiteFooter } from './components/EditorialFaqFooter';
import { GuideArticlePage } from './components/GuideArticlePage';
import { GlossaryPage } from './components/GlossaryPage';
import { AboutPage } from './components/AboutPage';
import { LegalPage } from './components/LegalPage';

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname || '/');
  const route = resolveRoute(pathname);

  useEffect(() => {
    document.title = getPageTitle(route);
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
      <Header currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route.type === 'home' && (
          <>
            <HeroSection onStartProposals={() => navigate('/', 'workbench')} />
            <PromptWorkbench />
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

        {route.type === 'legal' && <LegalPage page={route.page} onNavigate={navigate} />}
      </main>

      <SiteFooter onNavigate={navigate} />
    </div>
  );
}
