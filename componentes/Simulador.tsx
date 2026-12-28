"use client";

import { useState } from "react";
import { descargarCsv } from "@/lib/csv";
import { PLAN, plan, type PlanEscrito, type SemanaEscrita } from "@/lib/guardado";
import { cantidad, leerNumero } from "@/lib/numeros";
import { capacidadNecesaria, evaluar, planificar, type Datos } from "@/lib/plan";
import { Cobertura } from "./Cobertura";
import { Icono } from "./Icono";
import { PasoAPaso } from "./PasoAPaso";

const MAXIMO = 12;
const numero = (texto: string) => {
  const valor = leerNumero(texto);
  return valor === null || valor < 0 ? null : valor;
};

export function Simulador() {
  const escrito = plan.useDato();
  const [elegida, setElegida] = useState(0);

  const datos: Datos = {
    inicial: numero(escrito.inicial) ?? 0,
    capacidad: numero(escrito.capacidad) ?? 0,
    seguridad: numero(escrito.seguridad) ?? 0,
    lote: numero(escrito.lote) || 1,
    adelantar: escrito.adelantar,
    semanas: escrito.semanas.map((s) => ({ pronostico: numero(s.pronostico) ?? 0, pedidos: numero(s.pedidos) ?? 0 })),
  };
  const semanas = planificar(datos);
  const actual = semanas[Math.min(elegida, semanas.length - 1)];
  const sinNumero =
    [escrito.inicial, escrito.capacidad, escrito.seguridad].some((t) => numero(t) === null) ||
    !numero(escrito.lote) ||
    escrito.semanas.some((s) => numero(s.pronostico) === null || numero(s.pedidos) === null);

  const guardar = (cambio: Partial<PlanEscrito>) => plan.escribir({ ...plan.leer(), ...cambio });
  const cambiarSemana = (i: number, cambio: Partial<SemanaEscrita>) =>
    guardar({ semanas: escrito.semanas.map((s, j) => (j === i ? { ...s, ...cambio } : s)) });

  const descargar = () =>
    descargarCsv("plan-maestro.csv", [
      ["Semana", "Pronóstico", "Pedidos", "Mayor de los dos", "Inventario anterior", "Producción", "Inventario final"],
      ...semanas.map((s) => [s.semana, s.pronostico, s.pedidos, s.requerido, s.previo, s.produccion, s.final]),
    ]);

  const campo = (clave: "inicial" | "capacidad" | "seguridad" | "lote", nombre: string, ayuda: string) => (
    <label>
      <span>{nombre}</span>
      <input inputMode="decimal" value={escrito[clave]} aria-invalid={clave === "lote" ? !numero(escrito.lote) : numero(escrito[clave]) === null} onChange={(e) => guardar({ [clave]: e.target.value })} />
      <small>{ayuda}</small>
    </label>
  );

  return (
    <section className="seccion" id="simulador">
      <h2>Simulador</h2>
      <p className="bajada">Cambia los valores y mira cuánto conviene producir cada semana.</p>

      <div className="ecuacion">
        <p className="formula"><b className="i">I<sub>t</sub></b> = <b className="a">I<sub>t−1</sub></b> + <b className="q">Q<sub>t</sub></b> − <b className="m">máx(F<sub>t</sub>, O<sub>t</sub>)</b></p>
        <dl>
          <div><dt className="i">I<sub>t</sub></dt><dd>Inventario al final de la semana.</dd></div>
          <div><dt className="a">I<sub>t−1</sub></dt><dd>Lo que sobró de la semana anterior.</dd></div>
          <div><dt className="q">Q<sub>t</sub></dt><dd>Lo que se produce esta semana (PMP).</dd></div>
          <div><dt className="m">máx(F<sub>t</sub>, O<sub>t</sub>)</dt><dd>Regla de oro: el mayor entre el pronóstico y los pedidos reales, para no quedarse corto.</dd></div>
        </dl>
      </div>

      <div className="tarjeta">
        <div className="titulo-con-boton">
          <h3 className="con-icono"><Icono de="engranaje" /> Datos de la planta</h3>
          <button className="boton chico" type="button" onClick={() => { plan.escribir(PLAN); setElegida(0); }}>Volver al ejemplo</button>
        </div>
        <div className="parametros">
          <label className="ancho"><span>Producto a fabricar</span><input value={escrito.producto} onChange={(e) => guardar({ producto: e.target.value })} /></label>
          {campo("inicial", "Inventario inicial", "unidades")}
          {campo("capacidad", "Capacidad de la planta", "unidades por semana")}
          {campo("seguridad", "Inventario de seguridad", "lo que debe quedar cada semana")}
          {campo("lote", "Tamaño de lote", "se produce en múltiplos de")}
        </div>
        <label className="interruptor">
          <input type="checkbox" checked={escrito.adelantar} onChange={(e) => guardar({ adelantar: e.target.checked })} />
          <span>Adelantar producción <small>fabrica antes lo que no entrará en la capacidad de una semana futura</small></span>
        </label>
      </div>

      <div className="plan">
        <div className="tabla">
          <div className="titulo-con-boton">
            <h3>Planificación por semana</h3>
            <div className="acciones">
              <button className="boton chico" type="button" disabled={semanas.length >= MAXIMO} onClick={() => guardar({ semanas: [...escrito.semanas, escrito.semanas[escrito.semanas.length - 1]] })}>Agregar semana</button>
              <button className="boton chico" type="button" disabled={semanas.length === 1} onClick={() => guardar({ semanas: escrito.semanas.slice(0, -1) })}>Quitar la última</button>
              <button className="boton chico" type="button" onClick={descargar}>Descargar en CSV</button>
            </div>
          </div>
          <div className="desliza">
            <table className="semanas">
              <thead>
                <tr><th>Semana</th><th>Pronóstico <small>F</small></th><th>Pedidos <small>O</small></th><th>Regla de oro <small>máx(F, O)</small></th><th className="col-q">Producción <small>Q</small></th><th className="col-i">Inventario final <small>I</small></th></tr>
              </thead>
              <tbody>
                {semanas.map((s, i) => (
                  <tr key={i} className={s === actual ? "elegida" : undefined} onClick={() => setElegida(i)}>
                    <th scope="row"><button type="button" className="semana" aria-pressed={s === actual} aria-label={`Ver la cuenta de la semana ${s.semana}`}>{s.semana}</button></th>
                    <td><input aria-label={`Pronóstico de la semana ${s.semana}`} inputMode="decimal" value={escrito.semanas[i].pronostico} aria-invalid={numero(escrito.semanas[i].pronostico) === null} onChange={(e) => cambiarSemana(i, { pronostico: e.target.value })} /></td>
                    <td><input aria-label={`Pedidos de la semana ${s.semana}`} inputMode="decimal" value={escrito.semanas[i].pedidos} aria-invalid={numero(escrito.semanas[i].pedidos) === null} onChange={(e) => cambiarSemana(i, { pedidos: e.target.value })} /></td>
                    <td className="dato">{cantidad(s.requerido)}</td>
                    <td className="dato col-q">{cantidad(s.produccion)}{s.sinCapacidad && <span className="tope">al tope</span>}</td>
                    <td className={`dato col-i ${s.final < 0 ? "falta" : ""}`}>{cantidad(s.final)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {sinNumero && <p className="mensaje error" role="status">Hay casillas sin un número válido. Se cuentan como cero, y el lote como uno.</p>}
        </div>
        <PasoAPaso semana={actual} datos={datos} />
      </div>

      <div className="tarjeta">
        <h3 className="con-icono"><Icono de="barras" /> Cobertura de cada semana</h3>
        <Cobertura semanas={semanas} capacidad={datos.capacidad} elegida={actual.semana} elegir={(s) => setElegida(s - 1)} />
      </div>

      <Diagnostico datos={datos} producto={escrito.producto.trim() || "este producto"} />
    </section>
  );
}

function Diagnostico({ datos, producto }: { datos: Datos; producto: string }) {
  const { capacidad, seguridad = 0 } = datos;
  const semanas = planificar(datos);
  const estado = evaluar(semanas, seguridad);
  const total = semanas.reduce((suma, s) => suma + s.produccion, 0);
  const activas = semanas.filter((s) => s.produccion > 0).map((s) => s.semana);
  const cortas = semanas.filter((s) => s.final < (estado === "desabasto" ? 0 : seguridad)).map((s) => s.semana);
  const peor = Math.min(...semanas.map((s) => s.final));
  const conAdelanto = !datos.adelantar && evaluar(planificar({ ...datos, adelantar: true }), seguridad) === "factible";

  return (
    <div className="tarjeta diagnostico">
      <h3 className="con-icono"><Icono de="escudo" /> Diagnóstico</h3>
      <ol className="respuestas">
        <li><b>¿Qué producir?</b> {producto}.</li>
        <li><b>¿Cuánto producir?</b> {cantidad(total)} unidades en total, sin pasar de {cantidad(capacidad)} por semana.</li>
        <li><b>¿Cuándo producir?</b> {activas.length === 0 ? "No hace falta: el inventario alcanza." : activas.length === semanas.length ? "Todas las semanas." : `En ${enLista(activas)}.`}</li>
      </ol>
      <div className={`conclusion ${estado}`} role="status">
        {estado === "factible" && <p><b>El plan es factible.</b> La capacidad cubre la demanda y el inventario nunca baja de {cantidad(seguridad)}.</p>}
        {estado === "desabasto" && <p><b>Hay desabasto en {enLista(cortas)}.</b> Llegan a faltar {cantidad(-peor)} unidades: la capacidad y el inventario no cubren la demanda.</p>}
        {estado === "seguridad" && <p><b>Se cubre la demanda, pero sin el inventario de seguridad en {enLista(cortas)}.</b> Lo más bajo que queda son {cantidad(peor)} unidades de {cantidad(seguridad)}.</p>}
        {estado !== "factible" && (
          <p>
            {conAdelanto && "Adelantando producción sí alcanza con la capacidad actual. "}
            {conAdelanto ? "Sin adelantar, haría" : "Haría"} falta una capacidad de {cantidad(capacidadNecesaria(datos))} unidades por semana.
          </p>
        )}
      </div>
    </div>
  );
}

function enLista(semanas: number[]): string {
  if (semanas.length === 1) return `la semana ${semanas[0]}`;
  return `las semanas ${semanas.slice(0, -1).join(", ")} y ${semanas[semanas.length - 1]}`;
}
