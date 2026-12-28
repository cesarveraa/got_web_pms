import Link from "next/link";

export default function NoEncontrada() {
  return (
    <section className="seccion titulo">
      <h1>Esta página no existe</h1>
      <p>Puede que la dirección esté mal escrita.</p>
      <Link className="boton oscuro" href="/">Ir al inicio</Link>
    </section>
  );
}
