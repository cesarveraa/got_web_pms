import type { Metadata } from "next";
import { Calculadora } from "@/componentes/Calculadora";
import { Icono } from "@/componentes/Icono";

export const metadata: Metadata = {
  title: "Análisis ABC de inventarios",
  description: "Clasifica tus productos según su importancia económica y entiende paso a paso el resultado.",
};

const CLASES = [
  { clase: "A", texto: "Pocos productos concentran la mayor parte del valor económico. Necesitan seguimiento cercano y decisiones cuidadosas.", articulos: "10 % a 20 %", valor: "70 % a 80 %", control: "Estricto" },
  { clase: "B", texto: "Productos de importancia intermedia. Requieren revisión periódica y políticas de control moderadas.", articulos: "20 % a 30 %", valor: "15 % a 25 %", control: "Moderado" },
  { clase: "C", texto: "Muchos productos representan una parte pequeña del valor total. Pueden gestionarse con controles más simples.", articulos: "50 % a 70 %", valor: "5 % a 10 %", control: "Simple" },
];
const ERRORES = [
  "Clasificar por cantidad de unidades en lugar de valor anual.",
  "Olvidar ordenar de mayor a menor.",
  "No calcular el porcentaje acumulado.",
  "Tomar los porcentajes A, B y C como reglas exactas.",
  "Confundir el análisis ABC con el inventario de seguridad o el lote económico de compra.",
];

export default function PaginaAbc() {
  return (
    <div className="verde">
      <section className="seccion entrada-abc">
        <div>
          <p className="sobre">Análisis ABC</p>
          <h1>Clasifica tus productos según lo que valen en el año</h1>
          <p className="bajada">
            El análisis ABC ordena un inventario por su valor anual de consumo. Ayuda a ver qué productos necesitan mayor
            control, seguimiento y prioridad dentro de una empresa.
          </p>
          <div className="formula-abc">
            <span>Valor anual de consumo</span>
            <strong>Demanda anual × Costo unitario</strong>
          </div>
          <div className="acciones">
            <a className="boton principal" href="#calculadora">Resolver ejercicio</a>
            <a className="boton" href="#explicacion">Repasar el concepto</a>
          </div>
        </div>
        <div className="tarjeta estante">
          <p className="con-icono"><Icono de="caja" /> Valor acumulado del inventario</p>
          <p className="franja franja-A"><b>A</b> hasta el 80 %</p>
          <p className="franja franja-B"><b>B</b> hasta el 95 %</p>
          <p className="franja franja-C"><b>C</b> hasta el 100 %</p>
        </div>
      </section>

      <Calculadora />

      <section className="seccion" id="explicacion">
        <h2>Clasificar por valor, no solo por cantidad</h2>
        <p className="bajada">
          Un producto con pocas unidades puede ser crítico si su costo unitario es alto. Por eso se calcula cuánto valor
          económico consume cada producto durante el año.
        </p>
        <div className="tres">
          {CLASES.map((c) => (
            <article key={c.clase} className={`tarjeta borde-${c.clase}`}>
              <h3>Clase {c.clase}</h3>
              <p>{c.texto}</p>
            </article>
          ))}
        </div>
        <div className="tabla">
          <table>
            <caption>Porcentajes típicos</caption>
            <thead>
              <tr><th>Clase</th><th>Artículos</th><th>Valor total</th><th>Control</th></tr>
            </thead>
            <tbody>
              {CLASES.map((c) => (
                <tr key={c.clase}>
                  <td><b className={`clase clase-${c.clase}`}>{c.clase}</b></td>
                  <td>{c.articulos}</td><td>{c.valor}</td><td>{c.control}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="nota">Son aproximados. La calculadora empieza con los cortes de 80 % y 95 %, los de los ejercicios de clase, y se pueden cambiar.</p>
      </section>

      <section className="seccion" id="errores">
        <h2>Errores comunes</h2>
        <ul className="errores">{ERRORES.map((e) => <li key={e}>{e}</li>)}</ul>
      </section>
    </div>
  );
}
