import type { Metadata } from "next";
import { Practica } from "@/componentes/Practica";

export const metadata: Metadata = {
  title: "Practicar",
  description: "Ejercicios de análisis ABC y plan maestro de producción que se corrigen solos.",
};

export default function PaginaPractica() {
  return (
    <div className="noche">
      <section className="seccion">
        <h1>Demuestra lo aprendido</h1>
        <p className="bajada">Resuelve el ejercicio en la tabla y verifica. Con el mismo número, a todos les toca el mismo ejercicio.</p>
        <Practica />
      </section>
    </div>
  );
}
