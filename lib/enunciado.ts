import type { Fila } from "./abc";
import { leerNumero } from "./numeros";

const NUMERO = String.raw`(?<![\p{L}\d.,-])-?\d+(?:[.,]\d+)*(?![\p{L}\d])`;
const DEMANDA = String.raw`demandas?|consumos?|consumen?|requieren?|vendieron|(?:venden?|usan?)(?!\s*:)`;
const COSTO = String.raw`cuestan?|costos?|costes?|precios?|valen?`;
const PALABRA = new RegExp(String.raw`(?<!\p{L})(?:(${DEMANDA})|(${COSTO}))(?!\p{L})`, "iu");
const PRODUCTO = String.raw`(?:productos?|art[ií]culos?|[ií]tems?|c[oó]digos?)`;
// Palabras que siguen al nombre y no son parte de él.
const FIN_DEL_NOMBRE = /(?:^|[\s,:(–-]+)(?:tienen?|con|presenta|registra|se|su|sus|una?|la|el|es|de|y|cuya|cuyo|que|hay|son)$/iu;
const INICIO_DEL_NOMBRE = new RegExp(String.raw`^(?:y|el|la|los|las|un|una|del?|su|sus|cada|${PRODUCTO})(?=[\s:#]|$)[\s:#-]*`, "iu");

/** Saca nombres, demandas y costos de un enunciado o de una tabla pegada. */
export function leerEnunciado(texto: string): Fila[] {
  const tabla = leerTabla(texto);
  if (tabla.length > 0) return tabla;

  const partes: string[] = [];
  for (const parte of separar(texto)) {
    // «Su costo es de 50 Bs» continúa el producto anterior.
    if (partes.length > 0 && sinNombre(parte)) partes[partes.length - 1] += `, ${parte}`;
    else partes.push(parte);
  }

  return partes
    .map(leerParte)
    .filter((fila) => fila.demanda !== "" || fila.costo !== "")
    .map((fila, i) => ({ ...fila, nombre: fila.nombre || `Producto ${i + 1}` }));
}

function leerTabla(texto: string): Fila[] {
  const filas: Fila[] = [];
  const lineas = texto.split("\n").map((linea) => linea.trim()).filter(Boolean);
  for (const [i, linea] of lineas.entries()) {
    const columnas = linea.split(/\s*[\t|;]\s*/).filter(Boolean);
    const partes = columnas.length === 3 ? columnas : linea.match(/^(.*\S)\s+(\S+)\s+(\S+)$/)?.slice(1);
    const numeros = partes?.slice(1).map(leerNumero);
    if (partes && numeros && numeros.every((n) => n !== null)) {
      filas.push({ nombre: partes[0], demanda: partes[1], costo: partes[2] });
    } else if (i > 0) {
      return []; // Solo se perdona el encabezado.
    }
  }
  return filas;
}

function separar(texto: string): string[] {
  return texto
    .split(new RegExp(String.raw`[;\n]+|\.\s+(?=\p{Lu})|(?=(?<!\p{L})(?:el\s+)?${PRODUCTO}\s+\p{Lu})`, "u"))
    .map((parte) => parte.trim())
    .filter(Boolean);
}

function sinNombre(parte: string): boolean {
  return PALABRA.test(parte) && leerNombre(parte) === "";
}

function leerNombre(parte: string): string {
  let nombre = parte.slice(0, parte.search(PALABRA));
  // «Se venden 40 a 5 Bs»: lo que va desde el primer número suelto no es nombre.
  const numero = nombre.search(new RegExp(NUMERO, "u"));
  if (numero >= 0) nombre = nombre.slice(0, numero);
  nombre = recortar(nombre);
  nombre = nombre.slice(nombre.lastIndexOf(":") + 1).trim();
  const letra = nombre.match(new RegExp(String.raw`(?<!\p{L})${PRODUCTO}[\s:#-]+(\p{L})(?!\p{L})`, "iu"));
  for (let antes = ""; antes !== nombre; ) {
    antes = nombre;
    nombre = recortar(nombre.replace(FIN_DEL_NOMBRE, "")).replace(INICIO_DEL_NOMBRE, "");
  }
  // «Producto Y»: una sola letra después de la palabra producto es su nombre.
  return nombre || (letra?.[1] ?? "");
}

const recortar = (texto: string) => texto.replace(/[\s,:.(–-]+$/u, "").trim();

function leerParte(parte: string): Fila {
  const palabras = [...parte.matchAll(new RegExp(PALABRA, "giu"))];
  const numero = new RegExp(NUMERO, "u");
  let demanda = "";
  let costo = "";

  for (const [i, palabra] of palabras.entries()) {
    const desde = palabra.index + palabra[0].length;
    const tramo = parte.slice(desde, palabras[i + 1]?.index);
    const hallado = tramo.match(numero)?.[0];
    if (!hallado) continue;
    if (palabra[1]) demanda ||= hallado;
    else costo ||= hallado;
  }

  demanda ||= parte.match(new RegExp(String.raw`(${NUMERO})\s*(?:unidades|uds?\b|u\.)`, "iu"))?.[1] ?? "";
  costo ||= parte.match(new RegExp(String.raw`(${NUMERO})\s*(?:bs|bolivianos)(?!\p{L})`, "iu"))?.[1] ?? "";
  costo ||= parte.match(new RegExp(String.raw`(?<!\p{L})bs\.?\s*(\d+(?:[.,]\d+)*)`, "iu"))?.[1] ?? "";

  return { nombre: palabras.length > 0 ? leerNombre(parte) : "", demanda, costo };
}
