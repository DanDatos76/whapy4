import styles from "../styles/Locations.module.css";

export default function Locations() {
  const locations = [
    {
      city: "CONCEPCIÓN DEL URUGUAY",
      img: "usu.jpg", // imagen de ejemplo
    },
    {
      city: "BUENOS AIRES",
      img: "ba.jpg",
    },
    {
      city: "MIAMI",
      img: "mia.jpg",
    },
  ];

  return (
    <section className={styles.locationsSection}>
      <p className={styles.topLabel}>ESTAMOS DONDE NOS NECESITAS</p>
      <h2 className={styles.title}>
        Tu Equipo SEOdigital, <span>Siempre Cerca</span>
      </h2>
      <p className={styles.subtitle}>
        En SEOdigital, No Importa Dónde Te Encuentres, Estamos Comprometidos A
        Trabajar Codo A Codo Contigo. Nuestra Ubicación Física Es Solo Una Base,
        Porque Nuestro Equipo Está Disponible Para Ayudarte Desde Cualquier
        Parte Del Mundo. Conectamos A Través De La Tecnología Para Brindar
        Soluciones A Medida, Sin Fronteras.
      </p>

      <div className={styles.cards}>
        {locations.map((loc, index) => (
          <div key={index} className={styles.card}>
            <img src={loc.img} alt={loc.city} className={styles.mapImage} />
            <h3 className={styles.city}>{loc.city}</h3>
            <button className={styles.button}>Agendar Reunión</button>
          </div>
        ))}
      </div>
    </section>
  );
}
