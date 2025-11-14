import { Mail, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

const CONTACT_INFO = {
  name: "J. Arrayago",
  email: "jarrayago@abc.gob.ar",
  phone: "+54 2241 563807",
};

export const Header = () => {
  const openWhatsApp = (context: string) => {
    const messages = {
      support: `Hola ${CONTACT_INFO.name}, necesito soporte con PresupuestoPro`,
      general: `Hola ${CONTACT_INFO.name}, quiero consultar sobre PresupuestoPro`,
    };
    const message = messages[context as keyof typeof messages] || messages.general;
    const url = `https://wa.me/${CONTACT_INFO.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">PP</span>
          </div>
          <span className="font-bold text-lg">PresupuestoPro</span>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <Mail className="h-4 w-4" />
            <span>{CONTACT_INFO.email}</span>
          </a>
          
          <Button 
            onClick={() => openWhatsApp('support')}
            size="sm"
            className="bg-whatsapp hover:bg-whatsapp/90 text-whatsapp-foreground"
          >
            <MessageCircle className="h-4 w-4 mr-2" />
            Soporte Inmediato
          </Button>
        </div>

        <Button 
          onClick={() => openWhatsApp('support')}
          size="sm"
          className="md:hidden bg-whatsapp hover:bg-whatsapp/90 text-whatsapp-foreground"
        >
          <MessageCircle className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
};
