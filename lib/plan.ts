export type Semana = { pronostico: number; pedidos: number };
export type Datos = {
  inicial: number;
  capacidad: number;
  semanas: Semana[];
  /** Existencias que se quieren conservar al cerrar cada semana. */
  seguridad?: number;
  /** La producción sale en múltiplos de esta cantidad. */
  lote?: number;
  /** Fabricar antes lo que no entrará en la capacidad de una semana futura. */
  adelantar?: boolean;
};
export type SemanaPlanificada = Semana & {
  semana: number;
  previo: number;
  requerido: number;
  /** Lo que debe quedar al cierre: seguridad más lo que se adelanta. */
  reserva: number;
  necesidad: number;
  produccion: number;
  final: number;
  sinCapacidad: boolean;
};
export type Estado = "factible" | "seguridad" | "desabasto";

const RESTO = 1e-9;

export function planificar(datos: Datos): SemanaPlanificada[] {
  const { inicial, semanas, seguridad = 0, adelantar = false } = datos;
  const lote = datos.lote && datos.lote > 0 ? datos.lote : 0;
  const tope = lote ? Math.floor(datos.capacidad / lote + RESTO) * lote : datos.capacidad;
  const requeridos = semanas.map((s) => Math.max(s.pronostico, s.pedidos));

  // De atrás hacia adelante: lo que no entra en una semana queda como reserva de la anterior.
  const reservas = semanas.map(() => seguridad);
  if (adelantar) {
    for (let i = semanas.length - 1; i > 0; i--) {
      reservas[i - 1] = Math.max(seguridad, requeridos[i] + reservas[i] - tope);
    }
  }

  let previo = inicial;
  return semanas.map((s, i) => {
    const necesidad = Math.max(0, requeridos[i] + reservas[i] - previo);
    const pedida = lote ? Math.ceil(necesidad / lote - RESTO) * lote : necesidad;
    const produccion = Math.min(pedida, tope);
    const final = previo + produccion - requeridos[i];
    const fila = {
      ...s,
      semana: i + 1,
      previo,
      requerido: requeridos[i],
      reserva: reservas[i],
      necesidad,
      produccion,
      final,
      sinCapacidad: pedida > tope + RESTO,
    };
    previo = final;
    return fila;
  });
}

export function evaluar(plan: SemanaPlanificada[], seguridad = 0): Estado {
  if (plan.some((s) => s.final < -RESTO)) return "desabasto";
  if (plan.some((s) => s.final < seguridad - RESTO)) return "seguridad";
  return "factible";
}

/** La capacidad semanal con la que el mismo plan ya no tendría faltantes. */
export function capacidadNecesaria(datos: Datos): number {
  const plan = planificar({ ...datos, adelantar: false, capacidad: Number.MAX_SAFE_INTEGER });
  return Math.max(0, ...plan.map((s) => s.produccion));
}

/** Reparte una demanda anual en semanas enteras sin perder unidades por redondeo. */
export function repartirEnSemanas(anual: number, cuantas: number): number[] {
  const hasta = (semana: number) => Math.round((anual * semana) / 52);
  return Array.from({ length: cuantas }, (_, i) => hasta(i + 1) - hasta(i));
}
