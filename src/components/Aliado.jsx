"use client";
import styles from "../styles/Aliado.module.css";

export default function Aliado() {
  return (
    <section className={styles.hero}>
      <div className={styles.background}></div>

      <div className={styles.container}>
        <h1 className={styles.title}>
          Tu Aliado Digital Para El <br /> Éxito De Tu Empresa
        </h1>
        <p className={styles.subtitle}>
          SEOdigital es una empresa de desarrollo de software a medida que ayuda a negocios y profesionales a optimizar procesos, aumentar su productividad y potenciar sus resultados con soluciones digitales innovadoras, accesibles y totalmente personalizadas.
        </p>
        <button className={styles.button}>Agendar Reunión</button>
      </div>
    </section>
  );
}
