import { Button } from "./ui/button";
import { ArrowRight, MessageCircle } from "lucide-react";

const CONTACT_INFO = {
  name: "J. Arrayago",
  phone: "+54 2241 563807",
};

export const HeroSection = () => {
  const openWhatsApp = () => {
    const message = `Hola ${CONTACT_INFO.name}, quiero consultar sobre PresupuestoPro`;
    const url = `https://wa.me/${CONTACT_INFO.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  const scrollToForm = () => {
    const formElement = document.getElementById('budget-form');
    formElement?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-success/5 animate-gradient-shift" 
           style={{ backgroundSize: '200% 200%' }} />
      
      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Crea Presupuestos Profesionales en{" "}
            <span className="gradient-text">60 Segundos</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Asesorado directamente por {CONTACT_INFO.name}. Comienza ahora o contáctanos.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={scrollToForm}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[var(--shadow-primary)] hover-scale group"
            >
              Comenzar Ahora
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              onClick={openWhatsApp}
              size="lg"
              variant="outline"
              className="bg-whatsapp/10 hover:bg-whatsapp hover:text-whatsapp-foreground border-whatsapp/30 hover-scale"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Consultar por WhatsApp
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="bg-card/50 backdrop-blur-sm rounded-lg p-6 shadow-[var(--shadow-soft)] hover-scale">
              <div className="text-3xl font-bold text-primary mb-2">60s</div>
              <div className="text-sm text-muted-foreground">Tiempo promedio</div>
            </div>
            <div className="bg-card/50 backdrop-blur-sm rounded-lg p-6 shadow-[var(--shadow-soft)] hover-scale">
              <div className="text-3xl font-bold text-success mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Profesional</div>
            </div>
            <div className="bg-card/50 backdrop-blur-sm rounded-lg p-6 shadow-[var(--shadow-soft)] hover-scale">
              <div className="text-3xl font-bold text-payment mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Soporte disponible</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
