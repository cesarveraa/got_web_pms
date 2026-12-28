import { useSyncExternalStore } from "react";
import { CORTES, type Fila } from "./abc";

/** Un dato que se queda en el navegador y se comparte entre las páginas. */
function crear<T>(clave: string, inicial: T, valido: (dato: unknown) => boolean) {
  let actual = inicial;
  let leido = false;
  const oyentes = new Set<() => void>();

  const leer = () => {
    if (!leido) {
      leido = true;
      try {
        const dato: unknown = JSON.parse(localStorage.getItem(clave) ?? "null");
        if (valido(dato)) actual = dato as T;
      } catch {
        // Sin permiso para guardar o con un dato dañado se empieza con el ejemplo.
      }
    }
    return actual;
  };

  const escribir = (dato: T) => {
    leido = true;
    actual = dato;
    try {
      localStorage.setItem(clave, JSON.stringify(dato));
    } catch {
      // Sigue funcionando hasta cerrar la página.
    }
    oyentes.forEach((avisar) => avisar());
  };

  const suscribir = (avisar: () => void) => {
    oyentes.add(avisar);
    return () => void oyentes.delete(avisar);
  };

  return { leer, escribir, useDato: () => useSyncExternalStore(suscribir, leer, () => inicial) };
}

const textos = (dato: unknown, campos: string[]) =>
  typeof dato === "object" && dato !== null && campos.every((c) => typeof (dato as Record<string, unknown>)[c] === "string");

export type Inventario = { filas: Fila[]; corteA: string; corteB: string };
export const INVENTARIO: Inventario = {
  filas: [
    { nombre: "P1", demanda: "100", costo: "50" },
    { nombre: "P2", demanda: "500", costo: "8" },
    { nombre: "P3", demanda: "1000", costo: "1" },
  ],
  corteA: String(CORTES.a),
  corteB: String(CORTES.b),
};
export const inventario = crear<Inventario>("operaciones.inventario", INVENTARIO, (dato) => {
  const { filas } = (dato ?? {}) as { filas?: unknown };
  return (
    textos(dato, ["corteA", "corteB"]) &&
    Array.isArray(filas) &&
    filas.length > 0 &&
    filas.every((f) => textos(f, ["nombre", "demanda", "costo"]))
  );
});

export type SemanaEscrita = { pronostico: string; pedidos: string };
export type PlanEscrito = {
  producto: string;
  inicial: string;
  capacidad: string;
  seguridad: string;
  lote: string;
  adelantar: boolean;
  semanas: SemanaEscrita[];
};
export const PLAN: PlanEscrito = {
  producto: "Escritorios de oficina",
  inicial: "30",
  capacidad: "100",
  seguridad: "0",
  lote: "1",
  adelantar: false,
  semanas: [
    { pronostico: "80", pedidos: "100" },
    { pronostico: "100", pedidos: "80" },
    { pronostico: "120", pedidos: "50" },
    { pronostico: "100", pedidos: "40" },
  ],
};
export const plan = crear<PlanEscrito>("operaciones.plan", PLAN, (dato) => {
  const { semanas, adelantar } = (dato ?? {}) as { semanas?: unknown; adelantar?: unknown };
  return (
    textos(dato, ["producto", "inicial", "capacidad", "seguridad", "lote"]) &&
    typeof adelantar === "boolean" &&
    Array.isArray(semanas) &&
    semanas.length > 0 &&
    semanas.every((s) => textos(s, ["pronostico", "pedidos"]))
  );
});
