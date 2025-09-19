import React from 'react';
import '../styles/Header.css';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="header">
      <div className="logo">
        <img src="./logo2.png"alt="Logo" width={120} height={120} />
      </div>
      <button className="header-button">Contacto</button>
    </header>
  );
}