type Celda = string | number;

const numeros = new Intl.NumberFormat("es-BO", { useGrouping: false, maximumFractionDigits: 4 });

/** Con punto y coma y coma decimal, como lo abre una hoja de cálculo en español. */
export function armarCsv(filas: Celda[][]): string {
  return filas
    .map((fila) => fila.map((celda) => (typeof celda === "number" ? numeros.format(celda) : entrecomillar(celda))).join(";"))
    .join("\r\n");
}

function entrecomillar(texto: string): string {
  // Un nombre que empieza con «=» se abriría como fórmula.
  const seguro = /^[=+\-@\t\r]/.test(texto) ? `'${texto}` : texto;
  return /[";\r\n]/.test(seguro) ? `"${seguro.replaceAll('"', '""')}"` : seguro;
}

export function descargarCsv(nombre: string, filas: Celda[][]) {
  // La marca inicial hace que se lean bien las tildes.
  const direccion = URL.createObjectURL(new Blob(["\ufeff", armarCsv(filas)], { type: "text/csv;charset=utf-8" }));
  const enlace = document.createElement("a");
  enlace.href = direccion;
  enlace.download = nombre;
  enlace.click();
  setTimeout(() => URL.revokeObjectURL(direccion), 1000);
}
