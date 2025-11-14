import { useState } from "react";
import { FormStep1 } from "./form/FormStep1";
import { FormStep2 } from "./form/FormStep2";
import { FormStep3 } from "./form/FormStep3";
import { BudgetPreview } from "./BudgetPreview";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface BudgetData {
  // Step 1: Corporate Info
  name: string;
  email: string;
  phone: string;
  company: string;
  logoUrl: string;
  paymentLink: string;
  
  // Step 2: Client Info
  clientName: string;
  clientCompany: string;
  clientEmail: string;
  project: string;
  
  // Step 3: Budget Items
  items: Array<{
    id: string;
    concept: string;
    description: string;
    quantity: number;
    unitPrice: number;
  }>;
  includeVAT: boolean;
}

const INITIAL_DATA: BudgetData = {
  name: "J. Arrayago",
  email: "jarrayago@abc.gob.ar",
  phone: "+54 2241 563807",
  company: "ABC",
  logoUrl: "",
  paymentLink: "",
  clientName: "",
  clientCompany: "",
  clientEmail: "",
  project: "",
  items: [{
    id: "1",
    concept: "",
    description: "",
    quantity: 1,
    unitPrice: 0,
  }],
  includeVAT: true,
};

export const BudgetForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [data, setData] = useState<BudgetData>(INITIAL_DATA);

  const updateData = (updates: Partial<BudgetData>) => {
    setData(prev => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(prev => prev - 1);
  };

  return (
    <section id="budget-form" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Crea tu Presupuesto</h2>
          <p className="text-muted-foreground">Completa los datos en 3 simples pasos</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-card rounded-xl shadow-[var(--shadow-soft)] p-8">
            {/* Progress Steps */}
            <div className="flex items-center justify-between mb-8">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                      currentStep >= step
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {step}
                  </div>
                  {step < 3 && (
                    <div
                      className={`h-1 flex-1 mx-2 rounded transition-all ${
                        currentStep > step ? "bg-primary" : "bg-muted"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Form Steps */}
            <div className="animate-slide-in">
              {currentStep === 1 && <FormStep1 data={data} updateData={updateData} />}
              {currentStep === 2 && <FormStep2 data={data} updateData={updateData} />}
              {currentStep === 3 && <FormStep3 data={data} updateData={updateData} />}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-border">
              <Button
                onClick={prevStep}
                disabled={currentStep === 1}
                variant="outline"
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                Anterior
              </Button>
              
              {currentStep < 3 ? (
                <Button onClick={nextStep} className="bg-primary hover:bg-primary/90">
                  Siguiente
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button className="bg-success hover:bg-success/90">
                  Ver Presupuesto Final
                </Button>
              )}
            </div>
          </div>

          {/* Preview Section */}
          <BudgetPreview data={data} />
        </div>
      </div>
    </section>
  );
};
