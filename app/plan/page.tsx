import type { Metadata } from "next";
import { Icono } from "@/componentes/Icono";
import { Simulador } from "@/componentes/Simulador";

export const metadata: Metadata = {
  title: "Plan maestro de producción",
  description: "Qué es el plan maestro de producción (MPS), cómo se calcula y un simulador para planificar semana a semana.",
};

const QUE_ES = [
  { icono: "libro", titulo: "Definición", texto: "Es un documento que enumera todo lo que se va a producir, en qué cantidad y cuándo, traduciendo la planificación agregada en artículos específicos." },
  { icono: "barras", titulo: "Función principal", texto: "Asegurar que los recursos de producción estén disponibles en el momento exacto para satisfacer la demanda sin incurrir en excesos de inventario." },
  { icono: "puente", titulo: "Ubicación", texto: "Está entre los pronósticos a medio plazo (el plan agregado) y el control de planta a muy corto plazo (la programación detallada)." },
] as const;
const JERARQUIA = [
  { titulo: "Pronóstico de demanda agregada", texto: "Estimación general de ventas esperadas por familias de productos a largo plazo." },
  { titulo: "Plan de producción agregada", texto: "Niveles generales de producción, capacidad e inventarios para el mediano plazo." },
  { titulo: "Plan maestro de producción (MPS)", texto: "Plan detallado que indica qué artículos exactos producir y cuándo hacerlo en el corto plazo." },
  { titulo: "Planeación de requerimientos", texto: "Cálculo de los materiales, componentes y fechas necesarias para cumplir con el MPS." },
];
const PREGUNTAS = [
  { titulo: "¿Qué producir?", texto: "Los artículos exactos que deben fabricarse: se pasa de familias generales a productos específicos listos para la venta." },
  { titulo: "¿Cuánto producir?", texto: "Las cantidades de cada artículo que cubren la demanda, considerando el inventario actual y los límites de la planta." },
  { titulo: "¿Cuándo producir?", texto: "La semana o el día en que la producción debe estar terminada para cumplir con las entregas acordadas." },
];
const FACTORES = [
  { icono: "tendencia", titulo: "Pronóstico de demanda", texto: "Las estimaciones de ventas futuras que generan la necesidad de producción." },
  { icono: "caja", titulo: "Disponibilidad en inventario", texto: "Los materiales y productos terminados que ya se tienen y reducen la necesidad de fabricar." },
  { icono: "gente", titulo: "Capacidad de mano de obra", texto: "El personal disponible, los turnos y las horas de trabajo que determinan el ritmo posible." },
  { icono: "engranaje", titulo: "Capacidad del proceso", texto: "Los límites físicos de las máquinas y equipos en la planta de producción." },
  { icono: "escudo", titulo: "Política de capacidad", texto: "Lo que la empresa decide sobre horas extras, subcontratación o cuellos de botella." },
] as const;

export default function PaginaPlan() {
  return (
    <div className="azul">
      <section className="entrada-plan">
        <h1>Plan maestro de <em>producción</em></h1>
        <p>
          Un enfoque estructurado para planificar <b>qué producir</b>, <b>cuánto producir</b> y <b>cuándo producir</b>. Une la
          planificación agregada con la programación detallada.
        </p>
        <div className="acciones">
          <a className="boton claro" href="#que-es">Explorar el tema</a>
          <a className="boton ambar" href="#simulador">Ir al simulador</a>
        </div>
      </section>

      <section className="seccion" id="que-es">
        <h2>¿Qué es el MPS?</h2>
        <p className="bajada">El plan maestro de producción conecta la estrategia de la empresa con la ejecución diaria.</p>
        <div className="tres">
          {QUE_ES.map((q) => (
            <article key={q.titulo} className="tarjeta">
              <Icono de={q.icono} /><h3>{q.titulo}</h3><p>{q.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="banda">
        <section className="seccion">
          <h2>Jerarquía de la planeación</h2>
          <p className="bajada">El MPS forma parte de un proceso que va desde proyecciones globales hasta acciones específicas.</p>
          <ol className="jerarquia">
            {JERARQUIA.map((j, i) => (
              <li key={j.titulo} className={i === 2 ? "puente" : undefined}>
                <div className="tarjeta"><h3>{j.titulo}</h3><p>{j.texto}</p></div>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="seccion">
        <h2>Las tres preguntas</h2>
        <p className="bajada">Todo plan maestro tiene que responderlas para la planta.</p>
        <ol className="preguntas">
          {PREGUNTAS.map((p) => <li key={p.titulo}><h3>{p.titulo}</h3><p>{p.texto}</p></li>)}
        </ol>
      </section>

      <div className="banda">
        <section className="seccion">
          <h2>Factores clave</h2>
          <p className="bajada">El plan sale del equilibrio de cinco factores que condicionan las decisiones de corto plazo.</p>
          <ul className="factores">
            {FACTORES.map((f) => <li key={f.titulo}><Icono de={f.icono} /><h3>{f.titulo}</h3><p>{f.texto}</p></li>)}
          </ul>
        </section>
      </div>

      <Simulador />

      <section className="cierre">
        <h2>Conclusión</h2>
        <p>
          El <b>MPS</b> conecta la planeación agregada con la ejecución detallada y permite traducir la demanda y la
          capacidad en decisiones concretas de producción por artículo y período.
        </p>
      </section>
    </div>
  );
}
