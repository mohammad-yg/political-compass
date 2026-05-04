import { Footer } from './components/Footer';
import { DisclaimerSection } from './sections/DisclaimerSection';
import { FeaturesSection } from './sections/FeaturesSection';
import { FinalCTASection } from './sections/FinalCTASection';
import { HeroSection } from './sections/HeroSection';
import { HowItWorksSection } from './sections/HowItWorksSection';
import { PrivacySection } from './sections/PrivacySection';
import { StatisticsSection } from './sections/StatisticsSection';

export const LandingContainer = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-white to-gray-50">
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <PrivacySection />
      <DisclaimerSection />
      <StatisticsSection />
      <FinalCTASection />
      <Footer />
    </div>
  );
};
