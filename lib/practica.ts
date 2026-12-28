import { clasificar, type Clase, type Clasificado, type Producto } from "./abc";
import { leerNumero } from "./numeros";
import { planificar, type Semana, type SemanaPlanificada } from "./plan";

export type Nivel = "holgada" | "ajustada";
export type EjercicioPlan = { producto: string; capacidad: number; inicial: number; semanas: Semana[] };
export type RespuestaPlan = { requerido: string; produccion: string; final: string };
export type RespuestaAbc = { valor: string; clase: Clase | "" };

/** El número del ejercicio es la semilla: el 27 es el mismo para todos. */
function azar(semilla: number) {
  let estado = semilla >>> 0;
  return (desde: number, hasta: number) => {
    estado = (estado + 0x6d2b79f5) >>> 0;
    let t = estado;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    const fraccion = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    return desde + Math.floor(fraccion * (hasta - desde + 1));
  };
}

const MUEBLES = ["Sillas de oficina", "Mesas plegables", "Escritorios", "Sillas gamer"];
const ARTICULOS = ["Motor", "Sensor", "Cable", "Válvula", "Filtro", "Tornillo", "Rodamiento", "Correa"];

export function ejercicioPlan(numero: number, nivel: Nivel): EjercicioPlan {
  const entre = azar(numero * 2);
  const producto = MUEBLES[entre(0, MUEBLES.length - 1)];
  const inicial = entre(20, 99);
  const semanas = Array.from({ length: 4 }, () => ({ pronostico: entre(40, 129), pedidos: entre(30, 119) }));
  const holgada = entre(150, 199);
  if (nivel === "holgada") return { producto, inicial, semanas, capacidad: holgada };

  // Un poco menos de lo que pide la semana más cargada, para que la capacidad se sienta.
  const maxima = Math.max(...planificar({ inicial, semanas, capacidad: 1000 }).map((s) => s.produccion));
  return { producto, inicial, semanas, capacidad: maxima - entre(5, 20) };
}

export function corregirPlan(ejercicio: EjercicioPlan, respuestas: RespuestaPlan[]) {
  const correcto = planificar(ejercicio);
  const campos = ["requerido", "produccion", "final"] as const;
  const aciertos = correcto.map((s: SemanaPlanificada, i) =>
    campos.map((campo) => leerNumero(respuestas[i][campo]) === s[campo]),
  );
  return { correcto, aciertos, puntaje: aciertos.flat().filter(Boolean).length };
}

export function ejercicioAbc(numero: number): Producto[] {
  const entre = azar(numero * 2 + 1);
  const nombres = [...ARTICULOS];
  const usados = new Set<number>();
  // Del más caro al más barato, para que manden unos pocos.
  const rangos = [[150, 240, 90, 160], [30, 60, 200, 400], [15, 30, 150, 300], [3, 8, 300, 900], [1, 3, 400, 1500]];
  const productos = rangos.map(([costoMin, costoMax, demandaMin, demandaMax]) => {
    const nombre = nombres.splice(entre(0, nombres.length - 1), 1)[0];
    const costo = entre(costoMin, costoMax);
    let demanda = entre(demandaMin / 10, demandaMax / 10) * 10;
    while (usados.has(demanda * costo)) demanda += 10;
    usados.add(demanda * costo);
    return { nombre, demanda, costo };
  });
  for (let i = productos.length - 1; i > 0; i--) {
    const j = entre(0, i);
    [productos[i], productos[j]] = [productos[j], productos[i]];
  }
  return productos;
}

export function corregirAbc(ejercicio: Producto[], respuestas: RespuestaAbc[]) {
  const porNombre = new Map(clasificar(ejercicio).productos.map((p) => [p.nombre, p]));
  const correcto = ejercicio.map((p) => porNombre.get(p.nombre) as Clasificado);
  const aciertos = correcto.map((p, i) => [
    leerNumero(respuestas[i].valor) === p.valor,
    respuestas[i].clase === p.clase,
  ]);
  return { correcto, aciertos, puntaje: aciertos.flat().filter(Boolean).length };
}
