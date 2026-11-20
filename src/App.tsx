import { useState } from 'react';
import type { GuideItem } from './data/kitContent';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PromptWorkbench } from './components/PromptWorkbench';
import { GuideDirectory } from './components/GuideDirectory';
import { GuideDrawer } from './components/GuideDrawer';
import { CaseStudyLedger } from './components/CaseStudyLedger';
import { RateSanityCheck } from './components/RateSanityCheck';
import { EditorialFaqFooter } from './components/EditorialFaqFooter';

export default function App() {
  const [activeGuide, setActiveGuide] = useState<GuideItem | null>(null);

  const jumpToWorkbench = () => {
    const el = document.getElementById('workbench');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#151D18]">
      <Header onJumpToWorkbench={jumpToWorkbench} />

      <main>
        <HeroSection onStartProposals={jumpToWorkbench} />
        <PromptWorkbench />
        <GuideDirectory onSelectGuide={setActiveGuide} />
        <CaseStudyLedger />
        <RateSanityCheck />
        <EditorialFaqFooter />
      </main>

      <GuideDrawer guide={activeGuide} onClose={() => setActiveGuide(null)} />
    </div>
  );
}
