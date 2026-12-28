import { leerNumero } from "./numeros";

export type Clase = "A" | "B" | "C";
export type Cortes = { a: number; b: number };
export type Producto = { nombre: string; demanda: number; costo: number };
export type Fila = { nombre: string; demanda: string; costo: string };
export type Clasificado = Producto & {
  valor: number;
  porcentaje: number;
  acumulado: number;
  clase: Clase;
};

export const CORTES: Cortes = { a: 80, b: 95 };

export const CONTROL: Record<Clase, string> = {
  A: "Requiere control estricto, revisión frecuente, pronóstico cuidadoso y prioridad en compras.",
  B: "Requiere control moderado y revisión periódica.",
  C: "Puede manejarse con controles simples, reposición menos frecuente y menor esfuerzo administrativo.",
};

// Sumar porcentajes deja restos como 80,00000000000001.
const RESTO = 1e-9;

export function clasificar(productos: Producto[], cortes: Cortes = CORTES) {
  const conValor = productos.map((p) => ({ ...p, valor: p.demanda * p.costo }));
  const total = conValor.reduce((suma, p) => suma + p.valor, 0);
  if (total <= 0) return { total: 0, productos: [] as Clasificado[] };

  let suma = 0;
  const ordenados = conValor
    .sort((x, y) => y.valor - x.valor)
    .map((p, puesto): Clasificado => {
      suma += p.valor;
      const acumulado = (suma / total) * 100;
      // El de mayor valor es A aunque él solo ya pase el primer corte.
      const clase = puesto === 0 || acumulado <= cortes.a + RESTO ? "A" : acumulado <= cortes.b + RESTO ? "B" : "C";
      return { ...p, porcentaje: (p.valor / total) * 100, acumulado, clase };
    });

  return { total, productos: ordenados };
}

export function contar(productos: Clasificado[]): Record<Clase, number> {
  const cuenta = { A: 0, B: 0, C: 0 };
  for (const p of productos) cuenta[p.clase] += 1;
  return cuenta;
}

/** Convierte la tabla escrita por la persona en productos, o dice qué falta. */
export function revisar(filas: Fila[]): { productos: Producto[]; error: string | null } {
  const productos: Producto[] = [];
  if (filas.length === 0) return { productos, error: "Agrega al menos un producto antes de calcular." };

  for (const [i, fila] of filas.entries()) {
    const lugar = `Fila ${i + 1}`;
    const nombre = fila.nombre.trim();
    if (!nombre || !fila.demanda.trim() || !fila.costo.trim()) {
      return { productos: [], error: `${lugar}: faltan datos. Cada producto necesita nombre, demanda y costo.` };
    }
    const demanda = leerNumero(fila.demanda);
    const costo = leerNumero(fila.costo);
    if (demanda === null) return { productos: [], error: `${lugar}: la demanda anual tiene que ser un número.` };
    if (costo === null) return { productos: [], error: `${lugar}: el costo unitario tiene que ser un número.` };
    if (demanda < 0) return { productos: [], error: `${lugar}: la demanda anual no puede ser negativa.` };
    if (costo < 0) return { productos: [], error: `${lugar}: el costo unitario no puede ser negativo.` };
    productos.push({ nombre, demanda, costo });
  }

  if (productos.every((p) => p.demanda * p.costo === 0)) {
    return { productos: [], error: "El valor total es cero. Hace falta un producto con demanda y costo mayores a cero." };
  }
  return { productos, error: null };
}

export function revisarCortes(a: string, b: string): { cortes: Cortes; error: string | null } {
  const cortes = { a: leerNumero(a) ?? NaN, b: leerNumero(b) ?? NaN };
  const bien = cortes.a > 0 && cortes.a < cortes.b && cortes.b < 100;
  return { cortes, error: bien ? null : "Los cortes tienen que ir de menor a mayor, entre 0 y 100." };
}
