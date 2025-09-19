"use client";
import React from "react";
import Link from "next/link";
import "../styles/Footer2.css";

export default function FooterLegal() {
  return (
    <footer className="footer-legal">
      <p>© 2025</p>
      <div className="footer-links">
        <Link href="/terms">Términos de Servicio</Link>
        <span>|</span>
        <Link href="/privacy">Política de Privacidad</Link>
      </div>
      <div className="footer-subtext">
        <span>Términos de Uso para la Funcionalidad de Botones</span> |
        <span> Política de Privacidad para la Integración con DialogFlow</span> |
        <span> Política de Privacidad para la Integración con Google People API</span>
      </div>
    </footer>
  );
}
