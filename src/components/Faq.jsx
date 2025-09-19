"use client";
import { useState } from "react";
import styles from "../styles/Faq.module.css";

const faqs = [
  {
    question: "¿Cuánto Tarda El Desarrollo De Un Software/App?",
    answer:
      "El tiempo depende de la complejidad del proyecto. En promedio, un desarrollo puede tardar entre 8 y 16 semanas, considerando fases de análisis, diseño, programación, pruebas y entrega.",
  },
  {
    question: "¿Cómo Funciona La Integración Con Otras Herramientas?",
    answer:
      "Nos conectamos mediante APIs seguras y configuramos integraciones con tus sistemas actuales (CRM, ERP, plataformas de pago, etc.), garantizando compatibilidad y funcionamiento estable.",
  },
  {
    question: "¿Las Actualizaciones Tienen Costo Adicional?",
    answer:
      "Las actualizaciones críticas de seguridad están incluidas. Las mejoras o nuevas funcionalidades se presupuestan según los requerimientos del cliente.",
  },
  {
    question: "¿Ofrecen Soporte Técnico Continuo?",
    answer:
      "Sí, contamos con planes de soporte técnico 24/7, mantenimiento preventivo y correctivo, y asistencia personalizada para asegurar el correcto funcionamiento de tu software.",
  },
  {
    question: "¿Puedo Personalizar El Diseño Según Mi Marca?",
    answer:
      "Por supuesto. Adaptamos la interfaz y la experiencia de usuario a la identidad visual de tu empresa: colores, tipografías, logotipo y estilo general.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className={styles.faqSection}>
      <h2 className={styles.title}>
        ¿Tenés <span>Dudas?</span>
      </h2>
      <p className={styles.subtitle}>
        Aquí Las Respuestas A Las Preguntas Más Frecuentes.
      </p>
      <div className={styles.faqContainer}>
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`${styles.faqItem} ${
              activeIndex === index ? styles.active : ""
            }`}
          >
            <button
              className={styles.question}
              onClick={() => toggleFAQ(index)}
            >
              {faq.question}
              <span className={styles.icon}>
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>
            <div className={styles.answer}>
              <p>{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
