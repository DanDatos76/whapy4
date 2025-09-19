import React from 'react';
import '../styles/Hero.css';
import SectionIntro from '../components/SectionIntro';
import Bloques from '@/components/Bloques';
import Metodo from '@/components/Metodo';
import Bloquetime from '../components/Bloquetime';
import Apply from '../pages/apply';
import Aliado from '../components/Aliado';
import Videos from '@/components/Videos';
import FAQ from '@/components/Faq';
import Team from '@/components/Team';
import History from '@/components/History';
import Locations from '@/components/Locations';
import Cta from '@/components/Cta';

export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Impulsamos Tu Visión Con <br /> Software A Medida
          </h1>
          <p className="hero-subtitle">
            Desarrollamos Soluciones Digitales Personalizadas Que Convierten Tus Ideas En Productos Eficientes Y Escalables.
          </p>
          <a href="https://wa.me/541162140147" className="hero-button">
            EMPEZAR AHORA
          </a>
        </div>
      </section>

      {/* Aquí agregamos el componente que creamos */}
      <SectionIntro />
      <Bloques />
      <Metodo />
      <Apply />
      <Aliado />
      <Videos />
      <FAQ />
      <Team />
      <History />
      <Locations />
      <Cta />
    </>
  );
}
