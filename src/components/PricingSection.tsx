import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Check, X, Sparkles } from "lucide-react";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";

export const PricingSection = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: "Free",
      description: "Para comenzar",
      monthlyPrice: 0,
      annualPrice: 0,
      features: [
        { text: "3 presupuestos básicos", included: true },
        { text: "Contacto por WhatsApp estándar", included: true },
        { text: "Sin integración de link de pago", included: false },
        { text: "Sin plantillas personalizadas", included: false },
      ],
      cta: "Comenzar Gratis",
      variant: "outline" as const,
    },
    {
      name: "Premium",
      description: "Más Popular",
      monthlyPrice: 15,
      annualPrice: 12,
      badge: true,
      features: [
        { text: "Presupuestos ilimitados", included: true },
        { text: "WhatsApp Prioritario (30 min)", included: true },
        { text: "Integración de Link de Pago", included: true },
        { text: "Asesoría por J. Arrayago", included: true },
      ],
      cta: "Elegir Premium",
      variant: "default" as const,
    },
    {
      name: "Enterprise",
      description: "Para equipos",
      monthlyPrice: 49,
      annualPrice: 39,
      features: [
        { text: "Todo en Premium", included: true },
        { text: "WhatsApp Dedicado", included: true },
        { text: "Plantillas 100% personalizadas", included: true },
        { text: "Soporte prioritario por email", included: true },
      ],
      cta: "Contactar Ventas",
      variant: "outline" as const,
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Planes diseñados para tu crecimiento</h2>
          <p className="text-muted-foreground mb-8">Elige el plan perfecto para tu negocio</p>
          
          <div className="inline-flex items-center gap-4 bg-card rounded-full p-2 shadow-[var(--shadow-soft)]">
            <Label htmlFor="pricing-toggle" className={`px-4 py-2 rounded-full cursor-pointer transition-all ${!isAnnual ? 'bg-primary text-primary-foreground' : ''}`}>
              Mensual
            </Label>
            <Switch
              id="pricing-toggle"
              checked={isAnnual}
              onCheckedChange={setIsAnnual}
            />
            <Label htmlFor="pricing-toggle" className={`px-4 py-2 rounded-full cursor-pointer transition-all ${isAnnual ? 'bg-primary text-primary-foreground' : ''}`}>
              Anual
              <span className="ml-2 text-xs bg-success text-success-foreground px-2 py-1 rounded">
                Ahorra 20%
              </span>
            </Label>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`p-8 relative hover-scale transition-all ${
                plan.badge ? 'border-2 border-primary shadow-[var(--shadow-primary)]' : ''
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  {plan.description}
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                {!plan.badge && (
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                )}
              </div>

              <div className="text-center mb-6">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-bold">
                    ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-muted-foreground">/mes</span>
                </div>
                {isAnnual && plan.monthlyPrice > 0 && (
                  <p className="text-sm text-muted-foreground mt-2">
                    Facturado anualmente (${plan.annualPrice * 12}/año)
                  </p>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    {feature.included ? (
                      <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    ) : (
                      <X className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                    )}
                    <span className={feature.included ? "" : "text-muted-foreground"}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.variant}
                className={`w-full ${plan.badge ? 'bg-primary hover:bg-primary/90' : ''}`}
              >
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
