import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProgramRecommender } from './components/ProgramRecommender';
import { TransformationsSection } from './components/TransformationsSection';
import { CoachSection } from './components/CoachSection';
import { PricingSection } from './components/PricingSection';
import { CommunityAndReviews } from './components/CommunityAndReviews';
import { InquiryAndLocationSection } from './components/InquiryAndLocationSection';
import { Footer } from './components/Footer';
import { FloatingMobileCTA } from './components/FloatingMobileCTA';

export function App() {
  const [selectedPlanId, setSelectedPlanId] = useState('walk-in');
  const [selectedGoal, setSelectedGoal] = useState('Walk-in Trial Session');

  const handleSelectPlanAndScroll = useCallback(
    (planId: string, goalLabel?: string) => {
      setSelectedPlanId(planId);
      if (goalLabel) {
        setSelectedGoal(goalLabel);
      }
      const target = document.getElementById('inquiry');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    []
  );

  return (
    <div className="min-h-screen bg-[#070707] text-[#F5EFE0]">
      <Navbar onSelectPlanAndScroll={handleSelectPlanAndScroll} />
      <main>
        <HeroSection onSelectPlanAndScroll={handleSelectPlanAndScroll} />
        <ProgramRecommender onSelectPlanAndScroll={handleSelectPlanAndScroll} />
        <TransformationsSection onSelectPlanAndScroll={handleSelectPlanAndScroll} />
        <CoachSection />
        <PricingSection onSelectPlanAndScroll={handleSelectPlanAndScroll} />
        <CommunityAndReviews />
        <InquiryAndLocationSection
          selectedPlanId={selectedPlanId}
          onPlanChange={setSelectedPlanId}
          selectedGoal={selectedGoal}
          onGoalChange={setSelectedGoal}
        />
      </main>
      <Footer />
      <FloatingMobileCTA onSelectPlanAndScroll={handleSelectPlanAndScroll} />
    </div>
  );
}

export default App;
