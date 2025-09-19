"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import "../styles/Footer1.css";

export default function Footer1() {
  return (
    <footer className="footer1">
      <div className="footer1-top">
        <div className="footer1-logo">
          <Image src="/logo2.png" alt="Logo Whapi" width={150} height={250} />
        </div>
       
        <div className="footer1-lang">
        </div>
      </div>

      <div className="footer1-bottom">
        <div className="footer1-column">
          <h4>Herramientas Gratuitas</h4>
          <ul>
            <li><a href="#">Generador de Enlaces de Chat de WhatsApp</a></li>
            <li><a href="#">Generador de Códigos QR de WhatsApp</a></li>
            <li><a href="#">Formateador de Texto para WhatsApp</a></li>
            <li><a href="#">Verificador de Números de WhatsApp</a></li>
            <li><a href="#">Obtener foto de perfil de WhatsApp</a></li>
            <li><a href="#">Obtener catálogo de WhatsApp</a></li>
            <li><a href="#">Herramienta para Escapar Cadenas JSON</a></li>
          </ul>
        </div>

        <div className="footer1-column">
          <h4>Integraciones</h4>
          <ul>
            <li><a href="#">Make.com</a></li>
            <li><a href="#">n8n</a></li>
            <li><a href="#">DialogFlow</a></li>
            <li><a href="#">Pabbly Connect</a></li>
            <li><a href="#">Integrately</a></li>
          </ul>
        </div>

        <div className="footer1-column">
          <h4>Recursos</h4>
          <ul>
            <li><a href="#">Centro de Ayuda</a></li>
            <li><a href="#">API para Desarrolladores</a></li>
            <li><a href="#">Colección de Postman</a></li>
            <li><a href="#">API para Socios</a></li>
            <li><a href="#">GitHub</a></li>
          </ul>
        </div>

        <div className="footer1-column">
          <h4>Guías</h4>
          <ul>
            <li><a href="#">Guía: ChatBot en PHP</a></li>
            <li><a href="#">Guía: ChatBot en Python</a></li>
            <li><a href="#">Guía: ChatBot en Node.JS</a></li>
            <li><a href="#">Configuración de bot en Node.js</a></li>
            <li><a href="#">ChatBot en Java: Tutorial</a></li>
            <li><a href="#">Cómo elegir la API de WhatsApp Business. Comparación</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
