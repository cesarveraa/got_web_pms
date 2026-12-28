import type { CSSProperties } from "react";
import Link from "next/link";
import { Icono } from "@/componentes/Icono";
import { clasificar } from "@/lib/abc";
import { planificar } from "@/lib/plan";

const INVENTARIO = clasificar([
  { nombre: "Motor", demanda: 120, costo: 180 },
  { nombre: "Sensor", demanda: 430, costo: 34 },
  { nombre: "Válvula", demanda: 90, costo: 95 },
  { nombre: "Cable", demanda: 1800, costo: 3.5 },
  { nombre: "Filtro", demanda: 520, costo: 8 },
  { nombre: "Tornillo", demanda: 4000, costo: 0.8 },
]).productos;
const PLAN = planificar({
  inicial: 30,
  capacidad: 100,
  adelantar: true,
  semanas: [[80, 100], [100, 80], [120, 50], [100, 40]].map(([pronostico, pedidos]) => ({ pronostico, pedidos })),
});

export default function Portada() {
  return (
    <>
      <div className="portada">
        <header>
          <p className="sobre">Gerencia de Operaciones</p>
          <h1>Del inventario al plan de producción</h1>
          <p>Primero se decide qué productos importan más. Después, cuánto fabricar de ellos y en qué semana.</p>
        </header>

        <section className="mitad mitad-verde">
          <h2>Clasificar</h2>
          <p>Análisis ABC: ordena los productos por el valor que mueven en el año y los separa en tres clases.</p>
          <ul className="muestra-abc" aria-label="Ejemplo de clasificación">
            {INVENTARIO.map((p) => (
              <li key={p.nombre} style={{ "--ancho": `${(p.valor / INVENTARIO[0].valor) * 100}%` } as CSSProperties}>
                <span>{p.nombre}</span>
                <i className={`relleno-${p.clase}`} />
                <b className={`clase clase-${p.clase}`}>{p.clase}</b>
              </li>
            ))}
          </ul>
          <Link className="boton claro" href="/abc">Abrir la calculadora</Link>
        </section>

        <section className="mitad mitad-azul">
          <h2>Planificar</h2>
          <p>Plan maestro: con el pronóstico, los pedidos y la capacidad, dice qué producir cada semana.</p>
          <ol className="muestra-plan" aria-label="Ejemplo de plan de cuatro semanas">
            {PLAN.map((s) => (
              <li key={s.semana}>
                <b>{s.produccion}</b>
                <i style={{ height: `${s.produccion}%` }} />
                <span>S{s.semana}</span>
              </li>
            ))}
          </ol>
          <Link className="boton ambar" href="/plan">Abrir el simulador</Link>
        </section>

        <p className="paso-al-plan">
          <Icono de="flecha" />
          Un producto clasificado pasa al simulador con su demanda repartida por semanas.
        </p>
      </div>

      <section className="seccion practica-portada">
        <div>
          <h2>Practicar</h2>
          <p>
            Ejercicios de los dos temas que se corrigen solos. Cada uno tiene un número, así un grupo entero puede
            resolver el mismo.
          </p>
        </div>
        <Link className="boton oscuro" href="/practica">Resolver un ejercicio</Link>
      </section>
    </>
  );
}
