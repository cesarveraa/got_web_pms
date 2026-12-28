"use client";

import { useRouter } from "next/navigation";
import { CONTROL, contar, type Clase, type Clasificado, type Cortes } from "@/lib/abc";
import { descargarCsv } from "@/lib/csv";
import { PLAN, plan } from "@/lib/guardado";
import { cantidad, dinero, porcentaje } from "@/lib/numeros";
import { repartirEnSemanas } from "@/lib/plan";
import { Icono } from "./Icono";

type Props = { total: number; productos: Clasificado[]; cortes: Cortes };
const CLASES: Clase[] = ["A", "B", "C"];

export function ResultadoAbc({ total, productos, cortes }: Props) {
  const router = useRouter();
  const cuenta = contar(productos);
  const nombres = (clase: Clase) => productos.filter((p) => p.clase === clase).map((p) => p.nombre).join(", ") || "ninguno";
  const primero = productos[0];

  function planificar(p: Clasificado) {
    const semanas = repartirEnSemanas(p.demanda, 4);
    plan.escribir({
      ...PLAN,
      producto: p.nombre,
      inicial: "0",
      capacidad: String(Math.max(...semanas)),
      semanas: semanas.map((s) => ({ pronostico: String(s), pedidos: "0" })),
    });
    router.push("/plan#simulador");
  }

  function descargar() {
    descargarCsv("clasificacion-abc.csv", [
      ["Producto", "Demanda anual", "Costo unitario", "Valor anual", "% individual", "% acumulado", "Clase"],
      ...productos.map((p) => [p.nombre, p.demanda, p.costo, p.valor, p.porcentaje, p.acumulado, p.clase]),
    ]);
  }

  return (
    <section className="seccion" aria-labelledby="titulo-resultado">
      <div className="titulo-con-boton">
        <h2 id="titulo-resultado">Clasificación calculada</h2>
        <button className="boton" type="button" onClick={descargar}>Descargar en CSV</button>
      </div>

      <dl className="cifras">
        <div><dt>Productos</dt><dd>{productos.length}</dd></div>
        <div><dt>Valor total</dt><dd>{dinero(total)}</dd></div>
        {CLASES.map((c) => <div key={c} className={`borde-${c}`}><dt>Clase {c}</dt><dd>{cuenta[c]}</dd></div>)}
      </dl>

      <div className="tarjeta lectura">
        <h3>Interpretación gerencial</h3>
        <ul>
          <li>Los productos A concentran la mayor parte del valor y son los que más hay que vigilar: <b>{nombres("A")}</b>.</li>
          <li>Deberían tener prioridad en compras, revisión frecuente y pronósticos cuidadosos.</li>
          <li>Los productos C no se ignoran, pero no requieren el mismo nivel de control: <b>{nombres("C")}</b>.</li>
        </ul>
      </div>

      <div className="tabla">
        <table>
          <caption>Tabla final, de mayor a menor valor</caption>
          <thead>
            <tr><th>Producto</th><th>Clase</th><th className="num">Demanda anual</th><th className="num">Costo unitario</th><th className="num">Valor anual</th><th className="num">% individual</th><th className="num">% acumulado</th><th>Control recomendado</th><th><span className="oculto">Plan</span></th></tr>
          </thead>
          <tbody>
            {productos.map((p, i) => (
              <tr key={i}>
                <th scope="row">{p.nombre}</th>
                <td><b className={`clase clase-${p.clase}`}>{p.clase}</b></td>
                <td className="num">{cantidad(p.demanda)}</td>
                <td className="num">{dinero(p.costo)}</td>
                <td className="num">{dinero(p.valor)}</td>
                <td className="num">{porcentaje(p.porcentaje)}</td>
                <td className="num">{porcentaje(p.acumulado)}</td>
                <td className="control">{CONTROL[p.clase]}</td>
                <td><button className="boton chico" type="button" aria-label={`Planificar ${p.nombre}`} onClick={() => planificar(p)}>Planificar</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="nota">«Planificar» lleva el producto al simulador del plan maestro con su demanda anual repartida en semanas.</p>

      <div className="dos">
        <article className="tarjeta">
          <h3 className="con-icono"><Icono de="barras" /> Valor anual por producto</h3>
          <ul className="barras-abc">
            {productos.map((p, i) => (
              <li key={i}>
                <span title={p.nombre}>{p.nombre}</span>
                <span className="riel"><i className={`relleno-${p.clase}`} style={{ width: `${(p.valor / primero.valor) * 100}%` }} /></span>
                <span className="num">{dinero(p.valor)}</span>
              </li>
            ))}
          </ul>
          <Leyenda />
        </article>
        <article className="tarjeta">
          <h3 className="con-icono"><Icono de="tendencia" /> Curva acumulada</h3>
          <Curva productos={productos} cortes={cortes} />
        </article>
      </div>

      <article className="tarjeta pasos">
        <h3 className="con-icono"><Icono de="pasos" /> Explicación paso a paso</h3>
        <ol>
          <li>Se multiplica la demanda anual por el costo unitario de cada producto. Para <b>{primero.nombre}</b>: {cantidad(primero.demanda)} × {dinero(primero.costo)} = <b>{dinero(primero.valor)}</b>.</li>
          <li>Se suman todos los valores: el inventario mueve <b>{dinero(total)}</b> en el año.</li>
          <li>Se ordena de mayor a menor y se calcula qué porcentaje aporta cada uno. {primero.nombre} aporta el <b>{porcentaje(primero.porcentaje)}</b>.</li>
          <li>Se acumulan los porcentajes. Hasta el {cantidad(cortes.a)} % es clase A: <b>{nombres("A")}</b>.</li>
          <li>Desde ahí y hasta el {cantidad(cortes.b)} % es clase B: <b>{nombres("B")}</b>.</li>
          <li>Lo que completa el 100 % es clase C: <b>{nombres("C")}</b>.</li>
        </ol>
        {primero.acumulado > cortes.a && (
          <p>{primero.nombre} pasa por sí solo el corte de {cantidad(cortes.a)} %. Se queda en A porque es el producto que más valor mueve.</p>
        )}
        <p>Un producto con muchas unidades no siempre es el más importante: si su costo es bajo, mueve poco dinero. Los cortes pueden variar según la política de cada empresa.</p>
      </article>
    </section>
  );
}

export function Leyenda() {
  return (
    <p className="leyenda">
      {CLASES.map((c) => <span key={c}><i className={`relleno-${c}`} /> Clase {c}</span>)}
    </p>
  );
}

function Curva({ productos, cortes }: Omit<Props, "total">) {
  const ancho = Math.max(560, productos.length * 74);
  const [izquierda, derecha, arriba, abajo] = [46, ancho - 42, 26, 264];
  const y = (valor: number) => abajo - (valor / 100) * (abajo - arriba);
  // La curva sale de cero: cada producto agrega su tramo.
  const paso = (derecha - izquierda) / productos.length;
  const puntos = productos.map((p, i) => ({ ...p, x: izquierda + paso * (i + 1), y: y(p.acumulado) }));

  return (
    <div className="desliza" tabIndex={0} role="group" aria-label="Curva del porcentaje acumulado">
      <svg className="curva" viewBox={`0 0 ${ancho} 300`} style={{ minWidth: ancho * 0.8 }}>
        {[0, 50, 100].map((v) => (
          <g key={v}><line x1={izquierda} x2={derecha} y1={y(v)} y2={y(v)} className="guia" /><text x={izquierda - 8} y={y(v) + 4} textAnchor="end">{v} %</text></g>
        ))}
        {([["A", cortes.a], ["B", cortes.b]] as const).map(([clase, v]) => (
          <line key={clase} x1={izquierda} x2={derecha} y1={y(v)} y2={y(v)} className={`corte trazo-${clase}`} />
        ))}
        <polyline className="linea" points={[`${izquierda},${abajo}`, ...puntos.map((p) => `${p.x},${p.y}`)].join(" ")} />
        {puntos.map((p, i) => (
          <g key={i}>
            <title>{`${p.nombre}: ${porcentaje(p.acumulado)} acumulado, clase ${p.clase}`}</title>
            <circle cx={p.x} cy={p.y} r="16" fill="transparent" />
            <circle cx={p.x} cy={p.y} r="5.5" className={`punto punto-${p.clase}`} />
            <text className="valor" x={p.x} y={p.y + 22} textAnchor="middle">{cantidad(Math.round(p.acumulado * 10) / 10)}</text>
            <text x={p.x} y={abajo + 20} textAnchor="middle">{p.nombre.length > 11 ? `${p.nombre.slice(0, 10)}…` : p.nombre}</text>
          </g>
        ))}
      </svg>
      <p className="nota">Líneas punteadas: cortes de {cantidad(cortes.a)} % y {cantidad(cortes.b)} %.</p>
    </div>
  );
}
