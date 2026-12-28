const TRAZOS = {
  libro: "M12 6.25v13M12 6.25C10.8 5.5 9.2 5 7.5 5S4.2 5.5 3 6.25v13C4.2 18.5 5.8 18 7.5 18s3.3.5 4.5 1.25m0-13C13.2 5.5 14.8 5 16.5 5s3.3.5 4.5 1.25v13C19.8 18.5 18.2 18 16.5 18s-3.3.5-4.5 1.25",
  barras: "M5 20v-7h4v7M10 20V9h4v11M15 20V4h4v16M3 20h18",
  puente: "M3 17h18M5 17v-6m14 6v-6M3 11c4 0 5-5 9-5s5 5 9 5M9 17v-9m6 9v-9",
  tendencia: "M13 7h8v8M21 7l-8 8-4-4-6 6",
  caja: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  gente: "M16 19v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1M9.5 10a3 3 0 100-6 3 3 0 000 6M21 19v-1a4 4 0 00-3-3.9M15.5 4.2a3 3 0 010 5.6",
  engranaje: "M12 15a3 3 0 100-6 3 3 0 000 6M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.2 2.2m8.4 8.4l2.2 2.2m0-12.8l-2.2 2.2M7.8 16.2l-2.2 2.2",
  escudo: "M9 12l2 2 4-4M12 3l8 3v5c0 5-3.4 8.7-8 10-4.6-1.3-8-5-8-10V6z",
  dinero: "M12 4v16M16 7.5C15 6.5 13.700 6 12 6c-2.200 0-4 1-4 3s1.800 2.600 4 3 4 1 4 3-1.800 3-4 3c-1.700 0-3-.500-4-1.500",
  tabla: "M4 5h16v14H4zM4 10h16M4 14.500h16M10 10v9",
  hoja: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4",
  pasos: "M4 6h2M4 12h2M4 18h2M10 6h10M10 12h10M10 18h10",
  flecha: "M5 12h14M13 6l6 6-6 6",
} as const;

export function Icono({ de }: { de: keyof typeof TRAZOS }) {
  return (
    <svg className="icono" viewBox="0 0 24 24" aria-hidden="true">
      <path d={TRAZOS[de]} />
    </svg>
  );
}
