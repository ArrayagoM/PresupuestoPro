import { MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

const CONTACT_INFO = {
  name: "J. Arrayago",
  phone: "+54 2241 563807",
};

export const FloatingWhatsApp = () => {
  const [isHovered, setIsHovered] = useState(false);

  const openWhatsApp = () => {
    const message = `Hola ${CONTACT_INFO.name}, necesito ayuda con PresupuestoPro`;
    const url = `https://wa.me/${CONTACT_INFO.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={openWhatsApp}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        size="lg"
        className="bg-whatsapp hover:bg-whatsapp/90 text-whatsapp-foreground shadow-lg animate-pulse-whatsapp rounded-full h-14 transition-all"
        style={{ width: isHovered ? 'auto' : '56px' }}
      >
        <MessageCircle className="h-6 w-6" />
        {isHovered && (
          <span className="ml-2 whitespace-nowrap">¿Necesitas Ayuda?</span>
        )}
      </Button>
    </div>
  );
};
