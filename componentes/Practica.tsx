"use client";

import { useState, type ReactNode } from "react";
import type { Clase } from "@/lib/abc";
import { cantidad, dinero, porcentaje } from "@/lib/numeros";
import { corregirAbc, corregirPlan, ejercicioAbc, ejercicioPlan, type Nivel, type RespuestaAbc, type RespuestaPlan } from "@/lib/practica";

const MAYOR = 9999;

export function Practica() {
  const [tema, setTema] = useState<"plan" | "abc">("plan");
  const [nivel, setNivel] = useState<Nivel>("holgada");
  const [numero, setNumero] = useState(1);
  const otro = () => setNumero((n) => (n % MAYOR) + 1);

  return (
    <>
      <div className="controles">
        <Opciones titulo="Tema" valor={tema} cambiar={setTema} opciones={{ plan: "Plan maestro", abc: "Análisis ABC" }} />
        {tema === "plan" && <Opciones titulo="Capacidad" valor={nivel} cambiar={setNivel} opciones={{ holgada: "Alcanza", ajustada: "No alcanza" }} />}
        <label className="numero">
          Ejercicio n.º
          <input type="number" min={1} max={MAYOR} value={numero} onChange={(e) => setNumero(Math.min(MAYOR, Math.max(1, Math.trunc(Number(e.target.value)) || 1)))} />
        </label>
      </div>
      {/* La clave hace que cada ejercicio empiece con las casillas vacías. */}
      {tema === "plan" ? (
        <PracticaPlan key={`${nivel}-${numero}`} numero={numero} nivel={nivel} otro={otro} />
      ) : (
        <PracticaAbc key={numero} numero={numero} otro={otro} />
      )}
    </>
  );
}

function PracticaPlan({ numero, nivel, otro }: { numero: number; nivel: Nivel; otro: () => void }) {
  const [ejercicio] = useState(() => ejercicioPlan(numero, nivel));
  const [respuestas, setRespuestas] = useState<RespuestaPlan[]>(() => ejercicio.semanas.map(() => ({ requerido: "", produccion: "", final: "" })));
  const [verificado, setVerificado] = useState(false);
  const { correcto, aciertos, puntaje } = corregirPlan(ejercicio, respuestas);
  const campos = [["requerido", "Regla de oro"], ["produccion", "Producción"], ["final", "Inventario final"]] as const;

  return (
    <>
      <dl className="enunciado">
        <div><dt>Producto</dt><dd>{ejercicio.producto}</dd></div>
        <div><dt>Capacidad</dt><dd>{ejercicio.capacidad} por semana</dd></div>
        <div><dt>Inventario inicial</dt><dd>{ejercicio.inicial} unidades</dd></div>
        <div><dt>Fórmula</dt><dd><code>I = I anterior + Q − máx(F, O)</code></dd></div>
      </dl>
      <div className="tabla desliza">
        <table>
          <thead><tr><th>Semana</th><th>Pronóstico (F)</th><th>Pedidos (O)</th>{campos.map(([c, nombre]) => <th key={c}>{nombre}</th>)}</tr></thead>
          <tbody>
            {ejercicio.semanas.map((s, i) => (
              <tr key={i}>
                <th scope="row">{i + 1}</th><td className="dato">{s.pronostico}</td><td className="dato">{s.pedidos}</td>
                {campos.map(([campo, nombre], j) => (
                  <Casilla key={campo} verificado={verificado} bien={aciertos[i][j]} correcta={cantidad(correcto[i][campo])}>
                    <input aria-label={`${nombre} de la semana ${i + 1}`} disabled={verificado} value={respuestas[i][campo]}
                      onChange={(e) => setRespuestas(respuestas.map((r, k) => (k === i ? { ...r, [campo]: e.target.value } : r)))} />
                  </Casilla>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Verificar verificado={verificado} verificar={() => setVerificado(true)} puntaje={puntaje} total={12} otro={otro} />
    </>
  );
}

function PracticaAbc({ numero, otro }: { numero: number; otro: () => void }) {
  const [ejercicio] = useState(() => ejercicioAbc(numero));
  const [respuestas, setRespuestas] = useState<RespuestaAbc[]>(() => ejercicio.map(() => ({ valor: "", clase: "" })));
  const [verificado, setVerificado] = useState(false);
  const { correcto, aciertos, puntaje } = corregirAbc(ejercicio, respuestas);
  const cambiar = (i: number, cambio: Partial<RespuestaAbc>) => setRespuestas(respuestas.map((r, k) => (k === i ? { ...r, ...cambio } : r)));

  return (
    <>
      <dl className="enunciado">
        <div><dt>Cortes</dt><dd>A hasta 80 %, B hasta 95 %</dd></div>
        <div><dt>Fórmula</dt><dd><code>valor anual = demanda × costo</code></dd></div>
      </dl>
      <div className="tabla desliza">
        <table>
          <thead><tr><th>Producto</th><th>Demanda anual</th><th>Costo unitario</th><th>Valor anual (Bs)</th><th>Clase</th>{verificado && <th>% acumulado</th>}</tr></thead>
          <tbody>
            {ejercicio.map((p, i) => (
              <tr key={p.nombre}>
                <th scope="row">{p.nombre}</th><td className="dato">{cantidad(p.demanda)}</td><td className="dato">{dinero(p.costo)}</td>
                <Casilla verificado={verificado} bien={aciertos[i][0]} correcta={cantidad(correcto[i].valor)}>
                  <input aria-label={`Valor anual de ${p.nombre}`} inputMode="decimal" disabled={verificado} value={respuestas[i].valor} onChange={(e) => cambiar(i, { valor: e.target.value })} />
                </Casilla>
                <Casilla verificado={verificado} bien={aciertos[i][1]} correcta={correcto[i].clase}>
                  <select aria-label={`Clase de ${p.nombre}`} disabled={verificado} value={respuestas[i].clase} onChange={(e) => cambiar(i, { clase: e.target.value as Clase | "" })}>
                    <option value="">Elegir</option><option>A</option><option>B</option><option>C</option>
                  </select>
                </Casilla>
                {verificado && <td className="dato">{porcentaje(correcto[i].acumulado)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Verificar verificado={verificado} verificar={() => setVerificado(true)} puntaje={puntaje} total={10} otro={otro} />
    </>
  );
}

function Casilla({ verificado, bien, correcta, children }: { verificado: boolean; bien: boolean; correcta: string; children: ReactNode }) {
  return (
    <td className={`casilla ${verificado ? (bien ? "bien" : "mal") : ""}`}>
      {children}
      {verificado && <span>{bien ? "Correcto" : `Era ${correcta}`}</span>}
    </td>
  );
}

type PropsVerificar = { verificado: boolean; verificar: () => void; puntaje: number; total: number; otro: () => void };

function Verificar({ verificado, verificar, puntaje, total, otro }: PropsVerificar) {
  return (
    <div className="verificar">
      <div role="status">
        {verificado && (
          <p className={puntaje === total ? "bien" : "mal"}>
            <b>{puntaje} de {total}</b> {puntaje === total ? "¡Excelente!" : "Revisa las casillas marcadas y sigue practicando."}
          </p>
        )}
      </div>
      {verificado ? (
        <button className="boton ambar" type="button" onClick={otro}>Nuevo ejercicio</button>
      ) : (
        <button className="boton ambar" type="button" onClick={verificar}>Verificar respuestas</button>
      )}
    </div>
  );
}

function Opciones<T extends string>({ titulo, valor, cambiar, opciones }: { titulo: string; valor: T; cambiar: (v: T) => void; opciones: Record<T, string> }) {
  return (
    <fieldset className="opciones">
      <legend>{titulo}</legend>
      {(Object.entries(opciones) as [T, string][]).map(([clave, nombre]) => (
        <label key={clave}><input type="radio" name={titulo} checked={valor === clave} onChange={() => cambiar(clave)} />{nombre}</label>
      ))}
    </fieldset>
  );
}
