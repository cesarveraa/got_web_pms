"use client";

import { useRef, useState } from "react";
import { clasificar, revisar, revisarCortes, type Fila } from "@/lib/abc";
import { leerEnunciado } from "@/lib/enunciado";
import { INVENTARIO, inventario } from "@/lib/guardado";
import { Icono } from "./Icono";
import { ResultadoAbc } from "./ResultadoAbc";

const VACIA: Fila = { nombre: "", demanda: "", costo: "" };
const EJEMPLO: Fila[] = [
  { nombre: "Motor M-01", demanda: "120", costo: "180" },
  { nombre: "Sensor S-22", demanda: "430", costo: "34" },
  { nombre: "Cable C-10", demanda: "1800", costo: "3,5" },
  { nombre: "Válvula V-08", demanda: "90", costo: "95" },
  { nombre: "Filtro F-12", demanda: "520", costo: "8" },
  { nombre: "Tornillo T-02", demanda: "4000", costo: "0,8" },
];
const MUESTRA = "Producto P1 demanda 100 unidades y cuesta 50 Bs; Producto P2 demanda 500 unidades y cuesta 8 Bs; Producto P3 demanda 1000 unidades y cuesta 1 Bs.";

type Mensaje = { texto: string; tipo?: "bien" | "aviso" | "error" };

export function Calculadora() {
  const { filas, corteA, corteB } = inventario.useDato();
  const [enunciado, setEnunciado] = useState("");
  const [calculado, setCalculado] = useState(false);
  const [mensaje, setMensaje] = useState<Mensaje>({ texto: "Edita el ejemplo, pega un enunciado o carga otro ejemplo." });
  const resultado = useRef<HTMLDivElement>(null);
  const tabla = useRef<HTMLTableSectionElement>(null);

  const { productos, error: errorTabla } = revisar(filas);
  const { cortes, error: errorCortes } = revisarCortes(corteA, corteB);
  const error = errorTabla ?? errorCortes;
  const visible = calculado && !error;
  // Después de calcular, el resultado sigue a la tabla y un error se dice en el momento.
  const aviso: Mensaje = calculado && error ? { texto: error, tipo: "error" } : mensaje;

  const guardar = (cambio: Partial<typeof INVENTARIO>) => inventario.escribir({ ...inventario.leer(), ...cambio });

  function cambiar(i: number, cambio: Partial<Fila>) {
    guardar({ filas: filas.map((f, j) => (j === i ? { ...f, ...cambio } : f)) });
  }

  function agregar() {
    guardar({ filas: [...filas, VACIA] });
    setCalculado(false);
    setMensaje({ texto: "Producto agregado. Completa sus datos antes de calcular." });
    requestAnimationFrame(() => tabla.current?.querySelector<HTMLInputElement>("tr:last-child input")?.focus());
  }

  function quitar(i: number) {
    const quedan = filas.filter((_, j) => j !== i);
    guardar({ filas: quedan.length > 0 ? quedan : [VACIA] });
    if (quedan.length === 0) setCalculado(false);
    setMensaje({ texto: "Producto eliminado." });
  }

  function extraer() {
    if (!enunciado.trim()) return setMensaje({ texto: "Pega un problema antes de extraer los datos.", tipo: "error" });
    const leidas = leerEnunciado(enunciado);
    if (leidas.length === 0) {
      return setMensaje({ texto: "No se reconocieron productos. Prueba con frases como «Producto P1 demanda 100 y cuesta 50 Bs».", tipo: "error" });
    }
    guardar({ filas: leidas });
    setCalculado(false);
    const cuantos = leidas.length === 1 ? "Se extrajo 1 producto" : `Se extrajeron ${leidas.length} productos`;
    setMensaje({ texto: `${cuantos}. Revisa la tabla antes de calcular.`, tipo: "aviso" });
  }

  function calcular() {
    if (error) return setMensaje({ texto: error, tipo: "error" });
    setCalculado(true);
    setMensaje(
      productos.length < 3
        ? { texto: "Con menos de 3 productos el cálculo funciona, pero el análisis ABC dice poco.", tipo: "aviso" }
        : { texto: "Clasificación calculada. Si cambias la tabla, el resultado se actualiza.", tipo: "bien" },
    );
    requestAnimationFrame(() => resultado.current?.scrollIntoView?.({ block: "start" }));
  }

  function limpiar() {
    guardar({ filas: [VACIA], corteA: INVENTARIO.corteA, corteB: INVENTARIO.corteB });
    setEnunciado("");
    setCalculado(false);
    setMensaje({ texto: "La tabla quedó lista para un ejercicio nuevo." });
  }

  function cargarEjemplo() {
    guardar({ filas: EJEMPLO });
    setCalculado(false);
    setMensaje({ texto: "Ejemplo cargado. Puedes calcular o editar los valores.", tipo: "bien" });
  }

  return (
    <>
      <section className="seccion" id="calculadora">
        <h2>Ingresa los productos</h2>
        <p className="bajada">Completa la tabla o pega un enunciado. Cada producto necesita su demanda anual y su costo unitario.</p>

        <div className="mesa">
          <section className="tarjeta" aria-labelledby="titulo-problema">
            <h3 className="con-icono" id="titulo-problema"><Icono de="hoja" /> Pega aquí tu problema</h3>
            <textarea aria-labelledby="titulo-problema" rows={7} placeholder={MUESTRA} value={enunciado} onChange={(e) => setEnunciado(e.target.value)} />
            <button className="boton" type="button" onClick={extraer}>Extraer datos del texto</button>
            <p className="nota">También se puede pegar una tabla copiada de una hoja de cálculo. Lo que no aparece en el texto queda vacío.</p>
          </section>

          <section className="tarjeta" aria-labelledby="titulo-tabla">
            <h3 className="con-icono" id="titulo-tabla"><Icono de="tabla" /> Tabla de productos</h3>
            <div className="acciones">
              <button className="boton" type="button" onClick={agregar}>Agregar producto</button>
              <button className="boton" type="button" onClick={cargarEjemplo}>Cargar ejemplo</button>
              <button className="boton peligro" type="button" onClick={limpiar}>Limpiar datos</button>
            </div>
            <div className="tabla">
              <table className="editable" aria-labelledby="titulo-tabla">
                <thead><tr><th>Producto</th><th>Demanda anual</th><th>Costo (Bs)</th><th><span className="oculto">Quitar</span></th></tr></thead>
                <tbody ref={tabla}>
                  {filas.map((f, i) => (
                    <tr key={i}>
                      <td><input aria-label={`Producto ${i + 1}`} placeholder="P1" value={f.nombre} onChange={(e) => cambiar(i, { nombre: e.target.value })} /></td>
                      <td><input aria-label={`Demanda anual ${i + 1}`} placeholder="100" inputMode="decimal" value={f.demanda} onChange={(e) => cambiar(i, { demanda: e.target.value })} /></td>
                      <td><input aria-label={`Costo unitario ${i + 1}`} placeholder="50" inputMode="decimal" value={f.costo} onChange={(e) => cambiar(i, { costo: e.target.value })} /></td>
                      <td><button className="quitar" type="button" aria-label={`Quitar ${f.nombre || `la fila ${i + 1}`}`} onClick={() => quitar(i)}>×</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <fieldset className="cortes">
              <legend>Cortes del acumulado</legend>
              <label>A hasta <input inputMode="decimal" value={corteA} onChange={(e) => guardar({ corteA: e.target.value })} /> %</label>
              <label>B hasta <input inputMode="decimal" value={corteB} onChange={(e) => guardar({ corteB: e.target.value })} /> %</label>
            </fieldset>
            <div className="calcular">
              <button className="boton principal" type="button" onClick={calcular}>Calcular clasificación ABC</button>
              <p className={`mensaje ${aviso.tipo ?? ""}`} role="status">{aviso.texto}</p>
            </div>
          </section>
        </div>
      </section>
      <div ref={resultado} className="ancla">
        {visible && <ResultadoAbc {...clasificar(productos, cortes)} cortes={cortes} />}
      </div>
    </>
  );
}
