import Navigation from '@/components/navigation';
import HeroSection from '@/components/hero-section';
import ExperienceSection from '@/components/experience-section';
import TrustSection from '@/components/trust-section';
import EmotionalSection from '@/components/emotional-section';
import FeaturesGrid from '@/components/features-grid';
import PricingSection from '@/components/pricing-section';
import ClosingCTA from '@/components/closing-cta';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <ExperienceSection />
      <TrustSection />
      <EmotionalSection />
      <FeaturesGrid />
      <PricingSection />
      <ClosingCTA />
      <Footer />
    </div>
  );
}
