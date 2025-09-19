import styles from "../styles/Team.module.css";

const team = [
  {
    name: "Gustavo Gravagna",
    role: "CEO",
    image: "gus.png",
  },
  {
    name: "Javier Almada",
    role: "COO",
    image: "gus.png",
  },
  {
    name: "Santiago Escobar",
    role: "Head of Design",
    image: "gus.png",
  },
  {
    name: "Iara Silveira",
    role: "Head of People",
    image: "gus.png",
  },

];

export default function Team() {
  return (
    <section className={styles.teamSection}>
      <h3 className={styles.subtitle}>Conoce A Nuestros</h3>
      <h2 className={styles.title}>Teams Leaders</h2>
      <p className={styles.description}>
        Estas Son Las 4 Personas Encargadas De Las Principales Áreas
      </p>

      <div className={styles.teamGrid}>
        {team.map((member, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.imageWrapper}>
              <img src={member.image} alt={member.name} />
            </div>
            <h4 className={styles.name}>{member.name}</h4>
            <p className={styles.role}>{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
