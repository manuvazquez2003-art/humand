import AnnouncementBar from "@/components/landing/AnnouncementBar";
import Header from "@/components/landing/Header";
import HeroSection from "@/components/landing/HeroSection";
import SocialProof from "@/components/landing/SocialProof";
import ValueProposition from "@/components/landing/ValueProposition";
import BenefitsSection from "@/components/landing/BenefitsSection";
import ModulesSection from "@/components/landing/ModulesSection";
import AISection from "@/components/landing/AISection";
import SolutionsSection from "@/components/landing/SolutionsSection";
import OutcomesSection from "@/components/landing/OutcomesSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import DifferentiatorsSection from "@/components/landing/DifferentiatorsSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background antialiased selection:bg-brand-blue selection:text-primary-foreground">
      <AnnouncementBar />
      <Header />
      <main>
        <HeroSection />
        <SocialProof />
        <ValueProposition />
        <BenefitsSection />
        <ModulesSection />
        <AISection />
        <SolutionsSection />
        <OutcomesSection />
        <TestimonialsSection />
        <DifferentiatorsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
