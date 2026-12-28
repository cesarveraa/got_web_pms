import { cantidad } from "@/lib/numeros";
import type { Datos, SemanaPlanificada } from "@/lib/plan";

/** Entre paréntesis cuando es negativo, como se escribe en clase. */
const signo = (n: number) => (n < 0 ? `(${cantidad(n)})` : cantidad(n));

export function PasoAPaso({ semana: s, datos }: { semana: SemanaPlanificada; datos: Datos }) {
  const { capacidad, lote = 1, seguridad = 0 } = datos;
  return (
    <aside className="cuenta" aria-live="polite">
      <h3>Semana {s.semana}, paso a paso</h3>
      <ol>
        <li>
          <span>Regla de oro</span>
          <code>máx({cantidad(s.pronostico)}, {cantidad(s.pedidos)}) = <b>{cantidad(s.requerido)}</b></code>
        </li>
        <li>
          <span>Necesidad neta</span>
          <code>
            {cantidad(s.requerido)}{s.reserva > 0 && ` + ${cantidad(s.reserva)}`} − {signo(s.previo)} = <b>{cantidad(s.necesidad)}</b>
          </code>
          {s.reserva > 0 && (
            <small>
              {s.reserva > seguridad
                ? `Los ${cantidad(s.reserva)} deben quedar para las semanas que siguen${seguridad > 0 ? ", con el inventario de seguridad incluido" : ""}.`
                : `Los ${cantidad(s.reserva)} son el inventario de seguridad.`}
            </small>
          )}
          {s.requerido + s.reserva < s.previo && <small>El inventario alcanza, no hace falta producir.</small>}
        </li>
        <li className="q">
          <span>Producción</span>
          <code>Q = <b>{cantidad(s.produccion)}</b></code>
          {s.sinCapacidad ? (
            <small>{lote > 1 ? `En lotes de ${cantidad(lote)} no` : "No"} entra más en la capacidad de {cantidad(capacidad)}.</small>
          ) : (
            lote > 1 && s.produccion !== s.necesidad && <small>Se sube al siguiente múltiplo de {cantidad(lote)}.</small>
          )}
        </li>
        <li className="i">
          <span>Inventario final</span>
          <code>{cantidad(s.previo)} + {cantidad(s.produccion)} − {cantidad(s.requerido)} = <b>{cantidad(s.final)}</b></code>
          {s.final < 0 && <strong>Faltan {cantidad(-s.final)} unidades. Pasan a la semana siguiente.</strong>}
        </li>
      </ol>
    </aside>
  );
}
