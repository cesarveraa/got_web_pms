const conDecimales = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const sinSobras = new Intl.NumberFormat("es-BO", { maximumFractionDigits: 2 });

export const dinero = (valor: number) => `Bs ${conDecimales.format(valor)}`;
export const porcentaje = (valor: number) => `${conDecimales.format(valor)} %`;
export const cantidad = (valor: number) => sinSobras.format(valor);

/**
 * Lee un número escrito como se acostumbra en Bolivia: «1.800» son mil ochocientos
 * y «3,5» son tres y medio. También acepta «3.5» y «1,800.50».
 */
export function leerNumero(texto: string): number | null {
  const limpio = texto.replace(/\s/g, "");
  if (!/^-?\d[\d.,]*$/.test(limpio)) return null;

  const separadores = limpio.match(/[.,]/g) ?? [];
  const distintos = new Set(separadores);
  let normal = limpio;

  if (distintos.size === 2) {
    const decimal = separadores[separadores.length - 1];
    const miles = decimal === "," ? "." : ",";
    if (separadores.filter((s) => s === decimal).length > 1) return null;
    normal = limpio.replaceAll(miles, "").replace(decimal, ".");
  } else if (separadores.length > 0) {
    const sonMiles = /^-?[1-9]\d{0,2}([.,]\d{3})+$/.test(limpio);
    normal = sonMiles ? limpio.replace(/[.,]/g, "") : limpio.replace(",", ".");
  }

  const numero = Number(normal);
  return Number.isFinite(numero) ? numero : null;
}
