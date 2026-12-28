import { cantidad } from "@/lib/numeros";
import type { SemanaPlanificada } from "@/lib/plan";

type Props = { semanas: SemanaPlanificada[]; capacidad: number; elegida: number; elegir: (semana: number) => void };

const ALTO = 220;
const ARRIBA = 24;
const PASO = 128;

/** Dos barras por semana: lo que hay que cubrir y con qué se cubre. */
export function Cobertura({ semanas, capacidad, elegida, elegir }: Props) {
  const columnas = semanas.map((s) => {
    const atraso = Math.max(0, -s.previo);
    const inventario = Math.max(0, s.previo);
    return { ...s, atraso, inventario, falta: Math.max(0, -s.final) };
  });
  const maximo = Math.max(1, capacidad, ...columnas.flatMap((c) => [c.requerido + c.atraso, c.inventario + c.produccion]));
  const alto = (v: number) => (v / maximo) * ALTO;
  const base = ARRIBA + ALTO;
  const ancho = 60 + Math.max(4, semanas.length) * PASO;

  return (
    <>
      <p className="leyenda">
        <span><i className="g-requerido" /> Demanda</span>
        <span><i className="g-atraso" /> Pendiente de la semana anterior</span>
        <span><i className="g-inventario" /> Inventario anterior</span>
        <span><i className="g-produccion" /> Producción</span>
        <span><i className="g-falta" /> Falta</span>
      </p>
      <div className="desliza">
        <svg className="cobertura" viewBox={`0 0 ${ancho} 290`} style={{ minWidth: ancho * 0.82, maxWidth: ancho * 1.35 }} role="group" aria-label="Demanda y cobertura por semana">
          {columnas.map((c, i) => (
            <rect key={c.semana} className={`fondo ${c.semana === elegida ? "elegida" : ""}`} x={56 + i * PASO} y="0" width={PASO - 12} height="286" rx="8" />
          ))}
          <line x1="50" x2={ancho} y1={base} y2={base} className="eje" />
          <text x="42" y={base + 4} textAnchor="end">0</text>
          <line x1="50" x2={ancho} y1={base - alto(capacidad)} y2={base - alto(capacidad)} className="capacidad" />
          <text x="42" y={base - alto(capacidad) + 4} textAnchor="end">{cantidad(capacidad)}</text>
          {columnas.map((c, i) => {
            const x = 68 + i * PASO;
            const cubierto = c.inventario + c.produccion;
            return (
              <g key={c.semana} className="columna" onClick={() => elegir(c.semana)}>
                <title>{`Semana ${c.semana}: demanda ${cantidad(c.requerido)}, pendiente ${cantidad(c.atraso)}, inventario ${cantidad(c.inventario)}, producción ${cantidad(c.produccion)}, falta ${cantidad(c.falta)}`}</title>
                <rect className="zona" x={x - 12} y="0" width={PASO - 12} height="286" fill="transparent" />
                <Barra x={x} tramos={[["g-atraso", c.atraso], ["g-requerido", c.requerido]]} alto={alto} base={base} />
                <Barra x={x + 48} tramos={[["g-inventario", c.inventario], ["g-produccion", c.produccion], ["g-falta", c.falta]]} alto={alto} base={base} />
                <text className="valor" x={x + 22} y={base - alto(c.requerido + c.atraso) - 7} textAnchor="middle">{cantidad(c.requerido + c.atraso)}</text>
                <text className="valor" x={x + 70} y={base - alto(cubierto + c.falta) - 7} textAnchor="middle">{cantidad(cubierto)}</text>
                <text x={x + 46} y={base + 25} textAnchor="middle" className="nombre">Semana {c.semana}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className="nota">La línea punteada es la capacidad de la planta. El número sobre la segunda barra es lo disponible.</p>
    </>
  );
}

type PropsBarra = { x: number; tramos: [string, number][]; alto: (v: number) => number; base: number };

function Barra({ x, tramos, alto, base }: PropsBarra) {
  let suelo = base;
  return tramos
    .filter(([, valor]) => valor > 0)
    .map(([clase, valor]) => {
      const h = alto(valor);
      suelo -= h;
      return <rect key={clase} className={clase} x={x} y={suelo} width="44" height={Math.max(1, h - 2)} rx="3" />;
    });
}
