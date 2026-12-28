import { expect, test } from "vitest";
import { leerEnunciado } from "@/lib/enunciado";

const leer = (texto: string) => leerEnunciado(texto).map((f) => [f.nombre, f.demanda, f.costo].join("|"));

test.each([
  ["el ejemplo de la página",
    "Producto P1 demanda 100 unidades y cuesta 50 Bs; Producto P2 demanda 500 unidades y cuesta 8 Bs; Producto P3 demanda 1000 unidades y cuesta 1 Bs.",
    ["P1|100|50", "P2|500|8", "P3|1000|1"]],
  ["todo seguido y sin punto y coma",
    "Producto P1 demanda 100 y cuesta 50 Bs, producto P2 demanda 500 y cuesta 8 Bs",
    ["P1|100|50", "P2|500|8"]],
  ["nombres de varias palabras",
    "Motor M-01: demanda 120, costo 180\nVálvula de paso V-08: demanda 90, costo 95",
    ["Motor M-01|120|180", "Válvula de paso V-08|90|95"]],
  ["frases completas con introducción",
    "Una empresa maneja dos artículos. El producto A1 tiene una demanda anual de 1.800 unidades. Su costo unitario es de 3,5 Bs. El producto B2 tiene una demanda anual de 90 unidades y un costo de Bs 95.",
    ["A1|1.800|3,5", "B2|90|95"]],
  ["el costo antes que la demanda",
    "Producto X cuesta 12 Bs y su demanda es de 300 unidades",
    ["X|300|12"]],
  ["sin la palabra costo",
    "Producto P7 requiere 500 unidades a 8 Bs cada una",
    ["P7|500|8"]],
  ["varios en un solo párrafo, sin la palabra producto",
    "La ferretería vende: P1 demanda 100 y cuesta 50. P2 demanda 500 y cuesta 8.",
    ["P1|100|50", "P2|500|8"]],
  ["una tabla copiada de una hoja de cálculo",
    "Producto\tDemanda\tCosto\nCable C-10\t1.800\t3,5\nFiltro\t520\t8",
    ["Cable C-10|1.800|3,5", "Filtro|520|8"]],
  ["una tabla con espacios",
    "Cable C-10 1800 3.5\nFiltro 520 8",
    ["Cable C-10|1800|3.5", "Filtro|520|8"]],
])("lee %s", (_, texto, esperado) => expect(leer(texto)).toEqual(esperado));

test("una letra también es un nombre", () => {
  expect(leer("Producto X demanda 10 y cuesta 1; Producto Y demanda 100 y cuesta 9; el producto y tiene un costo de 7")).toEqual([
    "X|10|1", "Y|100|9", "y||7",
  ]);
});
test("no inventa lo que falta", () => {
  expect(leer("Producto P1 demanda 100 unidades; Producto P2 cuesta 8 Bs")).toEqual(["P1|100|", "P2||8"]);
});
test("no confunde el código del producto con un número", () => {
  expect(leer("Producto T-02 demanda 40 y cuesta 5")).toEqual(["T-02|40|5"]);
  expect(leer("La demanda anual de P1 es 100 y cuesta 50")[0]).toMatch(/\|100\|50$/);
});
test("un texto sin productos no da nada", () => {
  expect(leer("Hola, ¿cómo están?")).toEqual([]);
  expect(leer("")).toEqual([]);
});
