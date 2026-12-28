import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Barra } from "@/componentes/Barra";
import "./estilos.css";

const letra = Geist({ variable: "--letra", subsets: ["latin"] });
const numeros = Geist_Mono({ variable: "--letra-numeros", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Operaciones: del inventario al plan de producción", template: "%s · Operaciones" },
  description:
    "Clasifica un inventario con el análisis ABC, planifica qué producir cada semana con el plan maestro de producción y practica con ejercicios que se corrigen solos.",
};

export default function Raiz({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${letra.variable} ${numeros.variable}`}>
      <body>
        <a className="saltar" href="#contenido">Ir al contenido</a>
        <Barra />
        <main id="contenido">{children}</main>
        <footer className="pie">
          <p>Operaciones · Gerencia de Operaciones</p>
          <p>Los datos que escribes se quedan en este navegador.</p>
        </footer>
      </body>
    </html>
  );
}
