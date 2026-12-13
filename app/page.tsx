import feature from '@/components/feature'
import HeroSection from '@/components/hero-section'
import FeatureSection from '@/components/feature'
import ContentSection from '@/components/content-4';
import FAQsThree from '@/components/faqs-3';
import FooterSection from '@/components/footer';

const Home = () => {
  return (
    <main>
      <HeroSection />
      <FeatureSection />
      <ContentSection />
      <FAQsThree />
      <FooterSection />
    </main>
  );
}

export default Home