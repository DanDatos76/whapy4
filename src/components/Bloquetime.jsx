"use client";
import { useEffect, useRef } from "react";
import styles from "../styles/Bloquetime.module.css";

export default function Bloquetime({ items = [] }) {
  const refs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          } else {
            entry.target.classList.remove(styles.visible);
          }
        });
      },
      { threshold: 0.3 } // se activa cuando el 30% del bloque es visible
    );

    refs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.timeline}>
      <div className={styles.line}></div>
      {items.map((item, index) => (
        <div
          key={index}
          ref={(el) => (refs.current[index] = el)}
          className={`${styles.item} ${
            index % 2 === 0 ? styles.left : styles.right
          }`}
        >
          <div className={styles.content}>
            <span className={styles.badge}>{item.badge}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
