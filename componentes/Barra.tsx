"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const PAGINAS = [
  { ruta: "/abc", nombre: "Clasificar" },
  { ruta: "/plan", nombre: "Planificar" },
  { ruta: "/practica", nombre: "Practicar" },
];

export function Barra() {
  const actual = usePathname().replace(/\/$/, "");
  return (
    <header className="barra">
      <Link className="marca" href="/">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#1c2530" />
          <rect x="6" y="7" width="5" height="18" rx="1.5" fill="#22a585" />
          <rect x="13.5" y="13" width="5" height="12" rx="1.5" fill="#fbbf24" />
          <rect x="21" y="19" width="5" height="6" rx="1.5" fill="#6d9cf0" />
        </svg>
        Operaciones
      </Link>
      <nav aria-label="Principal">
        {PAGINAS.map((p) => (
          <Link key={p.ruta} href={p.ruta} aria-current={actual === p.ruta ? "page" : undefined}>
            {p.nombre}
          </Link>
        ))}
      </nav>
    </header>
  );
}
