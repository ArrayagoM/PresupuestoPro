import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { BudgetForm } from "@/components/BudgetForm";
import { PricingSection } from "@/components/PricingSection";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <BudgetForm />
        <PricingSection />
      </main>
      <FloatingWhatsApp />
    </div>
  );
};

export default Index;
