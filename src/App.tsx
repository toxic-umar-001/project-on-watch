import { Navbar } from '@/sections/Navbar';
import { HeroSection } from '@/sections/HeroSection';
import { FeaturesSection } from '@/sections/FeaturesSection';
import { ProductVariationsSection } from '@/sections/ProductVariationsSection';
import { SpecsSection, UseCasesSection, TestimonialsSection } from '@/sections/ContentSections';
import { FAQSection, PricingSection, Footer } from '@/sections/FAQPricingFooter';

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink-950 overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <div id="features">
          <FeaturesSection />
        </div>
        <div id="collection">
          <ProductVariationsSection />
        </div>
        <div id="specs">
          <SpecsSection />
        </div>
        <UseCasesSection />
        <div id="reviews">
          <TestimonialsSection />
        </div>
        <PricingSection />
        <div id="faq">
          <FAQSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
