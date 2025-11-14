PresupuestoPro: Generador de Presupuestos Profesional
Este proyecto es una herramienta web diseñada para que freelancers y pequeñas empresas puedan crear, gestionar y enviar presupuestos profesionales de forma rápida y eficiente.

La aplicación integra la información de contacto corporativa (jarrayago@abc.gob.ar, WhatsApp) y permite la inclusión de links de pago directos (ej. MercadoPago, Stripe) en el presupuesto final, facilitando el cobro inmediato.

(Reemplaza esta imagen con una captura de pantalla de tu proyecto)

Características Principales
Formulario Inteligente Multi-paso: Guía al usuario a través de la creación del presupuesto, con campos pre-cargados (Nombre, Email, Teléfono) para agilizar el proceso.

Integración de Link de Pago: Permite añadir un link de cobro personalizado (MercadoPago, Stripe, etc.) directamente en el presupuesto final.

Vista Previa en Tiempo Real: Un panel lateral muestra cómo se verá el presupuesto final mientras el usuario añade items.

Cálculos Automáticos: Calcula automáticamente el subtotal, IVA (configurable) y el total.

Acciones de Exportación:

Descargar el presupuesto como PDF.

Enviar el presupuesto directamente por WhatsApp (con mensajes predefinidos).

Enviar por Email.

Integración de Contacto: Botones de contacto de WhatsApp y email (con los datos de J. Arrayago) están integrados en toda la aplicación.

Planes y Monetización: Incluye una tabla de precios interactiva (Free, Premium, Enterprise) con un toggle para facturación mensual/anual.

Stack Tecnológico
Este proyecto está construido con un stack moderno para asegurar una experiencia de usuario rápida y reactiva:

Vite: Herramienta de frontend de próxima generación para un desarrollo y builds ultrarrápidos.

React: Biblioteca de JavaScript para construir interfaces de usuario.

TypeScript: Superset de JavaScript que añade tipado estático.

Tailwind CSS: Framework CSS utility-first para un diseño rápido y personalizado.

shadcn-ui: Colección de componentes de UI reutilizables.

Cómo Empezar (Desarrollo Local)
Si quieres ejecutar este proyecto en tu máquina local, puedes clonar este repositorio y seguir los pasos a continuación.

Requisitos:

Node.js & npm (Se recomienda usar nvm)

Pasos:

Bash

# 1. Clona el repositorio
git clone <URL_DE_TU_REPOSITORIO_GIT>

# 2. Navega al directorio del proyecto
cd <NOMBRE_DEL_PROYECTO>

# 3. Instala todas las dependencias necesarias
npm i

# 4. Inicia el servidor de desarrollo
# Esto abrirá la aplicación en tu navegador con recarga automática.
npm run dev
Despliegue (Deployment)
Este es un proyecto de Vite (React) y puede ser desplegado en cualquier plataforma de hosting estático.

Genera el build de producción:

Bash

npm run build
Despliega el contenido: Este comando creará una carpeta dist en la raíz de tu proyecto. Simplemente despliega el contenido de esta carpeta en tu servicio de hosting preferido.

Servicios populares:

Vercel

Netlify

GitHub Pages

Firebase Hosting