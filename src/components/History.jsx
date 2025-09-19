import styles from "../styles/History.module.css";

export default function History() {
  return (
    <section className={styles.historySection}>
      <h2 className={styles.title}>Nuestra Historia, <br /> Tu Confianza</h2>
      <p className={styles.subtitle}>
        Descubre Cómo Transformamos Ideas En Software De Alto Impacto
      </p>

      <div className={styles.textContainer}>
        <p>
          <strong>SEOdigital Nació Con Una Visión Clara:</strong> Impulsar A Las
          Empresas Hacia El Futuro Mediante Soluciones Tecnológicas Avanzadas.
          Desde Un Pequeño Equipo Multidisciplinario, Nos Enfocamos En Integrar
          IA, Automatización Y Software Con Innovación Y Adaptabilidad.
        </p>

        <p>
          Hoy Seguimos Creciendo, Liderando La Transformación Digital Y Creando
          Experiencias Que Conectan.{" "}
          <strong>En SEOdigital</strong>, Desarrollamos Software A Medida Que No Solo
          Resuelve Problemas, Sino Que Genera Vínculos Duraderos Entre Usuarios
          Y Tecnología, Impulsando La Satisfacción Del Cliente Y El Éxito
          Empresarial.
        </p>
      </div>
    </section>
  );
}
