// ServicesGrid.js
import React from 'react';
import styles from  "../styles/Bloques.module.css"

const Bloques = () => {
  return (
    <div className={styles.container}>
      {/* Tarjeta 1: Desarrollo de Software a Medida */}
      <div className={`${styles.card} ${styles.card1}`}>
        <h3>Desarrollo de Software a Medida</h3>
        <p>Soluciones digitales personalizadas para tu negocio.</p>
        {/* El ícono "A" se maneja con el pseudo-elemento ::after en CSS */}
      </div>

      {/* Tarjeta 2: Automatización de Procesos */}
      <div className={`${styles.card} ${styles.card2}`}>
        <h3>Automatización de Procesos</h3>
        <p>Optimización de flujos de trabajo mediante automatización.</p>
      </div>

      {/* Tarjeta 3: Integraciones Avanzadas */}
      <div className={`${styles.card} ${styles.card3}`}>
        <h3>Integraciones Avanzadas</h3>
        <p>Conexión de sistemas para mejorar la eficiencia.</p>
      </div>

      {/* Tarjeta 4: Escalabilidad y Rendimiento */}
      <div className={`${styles.card} ${styles.card4}`}>
        <h3>Escalabilidad y Rendimiento</h3>
        <p>Plataformas diseñadas para crecer sin perder rendimiento.</p>
        
      </div>

      {/* Tarjeta 5: UX/UI Centrado en el Usuario */}
      <div className={`${styles.card} ${styles.card5}`}>
        <h3>UX/UI Centrado en el Usuario</h3>
        <p>Diseño enfocado en la usabilidad y la experiencia del cliente.</p>
      </div>
    </div>
  );
};

export default Bloques;