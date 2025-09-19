// MethodologyHeader.js
import React from 'react';
import styles from '../styles/Metodo.module.css';

const Metodo = () => {
  return (
    <div className={styles.headerContainer}>
      <h2 className={styles.title}>
        Nuestra Metodología En Estos <br />
        <strong>Simples Pasos</strong>
      </h2>
      <p className={styles.subtitle}>
        Te Mostramos Nuestro Proceso Paso A Paso Para Que Sepas Exactamente Cómo Llevamos Tu Proyecto Desde La Idea Hasta La Entrega Final, De Forma Clara y Efectiva.
      </p>
    </div>
  );
};

export default Metodo;