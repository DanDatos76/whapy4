// src/pages/apply.js
import Bloquetime from "@/components/Bloquetime";

export default function Apply() {
  const items = [
    {
      badge: "Paso 1",
      title: "Cotización personalizada",
      body: "Analizamos tus necesidades y te ofrecemos la mejor solución adaptada a tu negocio.",
    },
    {
      badge: "Paso 2",
      title: "Planificación estratégica",
      body: "Definimos objetivos, tecnologías y el roadmap del proyecto para garantizar el éxito.",
    },
    {
      badge: "Paso 3",
      title: "Desarrollo e implementación",
      body: "Creamos y desplegamos soluciones eficientes para optimizar tu empresa.",
    },
    {
      badge: "Paso 4",
      title: "Crecimiento y optimización",
      body: "Aumenta tus ventas y reduce costos con nuestras soluciones tecnológicas innovadoras.",
    },
  ];

  return <Bloquetime items={items} />;
}
