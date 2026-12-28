import { describe, expect, test } from "vitest";
import { clasificar, contar, revisar, revisarCortes } from "@/lib/abc";
import { armarCsv } from "@/lib/csv";
import { leerNumero } from "@/lib/numeros";
import { capacidadNecesaria, evaluar, planificar, repartirEnSemanas, type Datos } from "@/lib/plan";
import { corregirAbc, corregirPlan, ejercicioAbc, ejercicioPlan } from "@/lib/practica";

describe("números", () => {
  test.each([
    ["1800", 1800], ["1.800", 1800], ["1.800,50", 1800.5], ["1,800.50", 1800.5], ["1.234.567", 1234567],
    ["3,5", 3.5], ["3.5", 3.5], ["0.125", 0.125], ["0,8", 0.8], ["-4", -4], [" 12 000 ", 12000], ["12.3456", 12.3456],
  ])("%s", (texto, valor) => expect(leerNumero(texto)).toBe(valor));
  test.each(["", "abc", "1.2.3", "12a", "--3", "1,2,3.4.5"])("«%s» no es un número", (texto) =>
    expect(leerNumero(texto)).toBeNull(),
  );
});

describe("análisis ABC", () => {
  const ejemplo = [
    { nombre: "Tornillo", demanda: 4000, costo: 0.8 },
    { nombre: "Motor", demanda: 120, costo: 180 },
    { nombre: "Sensor", demanda: 430, costo: 34 },
    { nombre: "Cable", demanda: 1800, costo: 3.5 },
    { nombre: "Válvula", demanda: 90, costo: 95 },
    { nombre: "Filtro", demanda: 520, costo: 8 },
  ];

  test("ordena por valor anual y clasifica por el acumulado", () => {
    const { total, productos } = clasificar(ejemplo);
    expect(total).toBe(58430);
    expect(productos.map((p) => p.nombre + p.clase)).toEqual(["MotorA", "SensorA", "VálvulaA", "CableB", "FiltroB", "TornilloC"]);
    expect(productos[2].acumulado).toBeCloseTo(76.62, 2);
    expect(productos.at(-1)?.acumulado).toBe(100);
    expect(contar(productos)).toEqual({ A: 3, B: 2, C: 1 });
  });
  test("un acumulado justo en el corte se queda en la clase", () => {
    const valores = [50, 30, 15, 5].map((costo, i) => ({ nombre: String(i), demanda: 1, costo }));
    expect(clasificar(valores).productos.map((p) => p.clase).join("")).toBe("AABC");
    // 2,7 + 2,1 es el 80 % exacto, pero en decimales de la máquina se pasa por muy poco.
    const decimos = [2.7, 2.1, 0.6, 0.6].map((costo, i) => ({ nombre: String(i), demanda: 1, costo }));
    expect(clasificar(decimos).productos.map((p) => p.clase).join("")).toBe("AABC");
  });
  test("el producto de mayor valor es A aunque pase el corte él solo", () => {
    const productos = [{ nombre: "x", demanda: 97, costo: 1 }, { nombre: "y", demanda: 3, costo: 1 }];
    expect(clasificar(productos).productos.map((p) => p.clase)).toEqual(["A", "C"]);
  });
  test("los cortes se pueden cambiar", () => {
    expect(contar(clasificar(ejemplo, { a: 60, b: 90 }).productos)).toEqual({ A: 1, B: 3, C: 2 });
  });
  test("revisa la tabla antes de calcular", () => {
    const fila = { nombre: "P1", demanda: "1.000", costo: "2,5" };
    expect(revisar([fila])).toEqual({ productos: [{ nombre: "P1", demanda: 1000, costo: 2.5 }], error: null });
    expect(revisar([]).error).toMatch(/al menos un producto/);
    expect(revisar([fila, { ...fila, costo: " " }]).error).toMatch(/Fila 2: faltan datos/);
    expect(revisar([{ ...fila, demanda: "mil" }]).error).toMatch(/demanda anual tiene que ser un número/);
    expect(revisar([{ ...fila, costo: "x" }]).error).toMatch(/costo unitario tiene que ser un número/);
    expect(revisar([{ ...fila, demanda: "-1" }]).error).toMatch(/demanda anual no puede ser negativa/);
    expect(revisar([{ ...fila, costo: "-1" }]).error).toMatch(/costo unitario no puede ser negativo/);
    expect(revisar([{ ...fila, costo: "0" }]).error).toMatch(/valor total es cero/);
  });
  test("revisa los cortes", () => {
    expect(revisarCortes("70", "92,5")).toEqual({ cortes: { a: 70, b: 92.5 }, error: null });
    for (const [a, b] of [["95", "80"], ["80", "80"], ["0", "90"], ["80", "100"], ["", "95"]]) {
      expect(revisarCortes(a, b).error).not.toBeNull();
    }
  });
});

describe("plan maestro", () => {
  const base: Datos = {
    inicial: 30,
    capacidad: 100,
    semanas: [[80, 100], [100, 80], [120, 50], [100, 40]].map(([pronostico, pedidos]) => ({ pronostico, pedidos })),
  };
  const produccion = (d: Datos) => planificar(d).map((s) => s.produccion);
  const finales = (d: Datos) => planificar(d).map((s) => s.final);

  test("produce lo necesario sin pasar de la capacidad", () => {
    expect(produccion(base)).toEqual([70, 100, 100, 100]);
    expect(finales(base)).toEqual([0, 0, -20, -20]);
    expect(planificar(base).map((s) => s.sinCapacidad)).toEqual([false, false, true, true]);
    expect(evaluar(planificar(base))).toBe("desabasto");
  });
  test("adelanta lo que después no entra", () => {
    const datos = { ...base, adelantar: true };
    expect(produccion(datos)).toEqual([90, 100, 100, 100]);
    expect(finales(datos)).toEqual([20, 20, 0, 0]);
    expect(evaluar(planificar(datos))).toBe("factible");
  });
  test("si sobra inventario no fabrica", () => {
    expect(produccion({ ...base, inicial: 250 })).toEqual([0, 0, 70, 100]);
  });
  test("guarda el inventario de seguridad y avisa si no llega", () => {
    const datos = { ...base, capacidad: 130, seguridad: 15 };
    expect(finales(datos)).toEqual([15, 15, 15, 15]);
    expect(evaluar(planificar(datos), 15)).toBe("factible");
    const justo = { ...base, capacidad: 110, seguridad: 15 };
    expect(finales(justo)).toEqual([15, 15, 5, 15]);
    expect(evaluar(planificar(justo), 15)).toBe("seguridad");
  });
  test("fabrica lotes enteros que entran en la capacidad", () => {
    expect(produccion({ ...base, lote: 40 })).toEqual([80, 80, 80, 80]);
    expect(produccion({ ...base, capacidad: 125, lote: 25 })).toEqual([75, 100, 125, 100]);
    expect(produccion({ ...base, capacidad: 30, lote: 40 })).toEqual([0, 0, 0, 0]);
  });
  test("la capacidad necesaria alcanza, y con una menos ya no", () => {
    const justa = capacidadNecesaria(base);
    expect(justa).toBe(120);
    expect(evaluar(planificar({ ...base, capacidad: justa }))).toBe("factible");
    expect(evaluar(planificar({ ...base, capacidad: justa - 1 }))).toBe("desabasto");
  });
  test("adelantar encuentra un plan siempre que exista alguno", () => {
    let factibles = 0;
    for (let caso = 0; caso < 400; caso++) {
      const n = (k: number, hasta: number) => (Math.imul(caso + 1, 2654435761 + k * 40503) >>> 8) % hasta;
      const datos: Datos = {
        inicial: n(1, 5), capacidad: 1 + n(2, 6), seguridad: n(3, 3), lote: 1 + n(4, 3), adelantar: true,
        semanas: [5, 6, 7].map((k) => ({ pronostico: n(k, 7), pedidos: n(k + 9, 7) })),
      };
      const opciones = Array.from({ length: datos.capacidad + 1 }, (_, i) => i).filter((q) => q % datos.lote! === 0);
      const existe = (i: number, inventario: number): boolean =>
        i === 3 || opciones.some((q) => {
          const queda = inventario + q - Math.max(datos.semanas[i].pronostico, datos.semanas[i].pedidos);
          return queda >= datos.seguridad! && existe(i + 1, queda);
        });
      const hay = existe(0, datos.inicial);
      factibles += Number(hay);
      expect(evaluar(planificar(datos), datos.seguridad) === "factible", JSON.stringify(datos)).toBe(hay);
    }
    expect(factibles).toBeGreaterThan(50);
    expect(factibles).toBeLessThan(350);
  });
  test("reparte la demanda anual sin perder unidades", () => {
    expect(repartirEnSemanas(120, 4)).toEqual([2, 3, 2, 2]);
    expect(repartirEnSemanas(1801, 52).reduce((a, b) => a + b)).toBe(1801);
  });
});

describe("práctica", () => {
  test("el número del ejercicio lo fija", () => {
    expect(ejercicioPlan(27, "holgada")).toEqual(ejercicioPlan(27, "holgada"));
    expect(ejercicioPlan(27, "holgada")).not.toEqual(ejercicioPlan(28, "holgada"));
    expect(ejercicioAbc(27)).toEqual(ejercicioAbc(27));
    expect(ejercicioAbc(27)).not.toEqual(ejercicioAbc(28));
  });
  test("cada nivel hace lo que dice", () => {
    for (let n = 1; n <= 300; n++) {
      expect(planificar(ejercicioPlan(n, "holgada")).some((s) => s.sinCapacidad)).toBe(false);
      expect(planificar(ejercicioPlan(n, "ajustada")).some((s) => s.sinCapacidad)).toBe(true);
    }
  });
  test("los ejercicios ABC tienen las tres clases y no repiten nombre ni valor", () => {
    for (let n = 1; n <= 300; n++) {
      const productos = ejercicioAbc(n);
      expect(new Set(productos.map((p) => p.nombre)).size).toBe(5);
      expect(new Set(productos.map((p) => p.demanda * p.costo)).size).toBe(5);
      const cuenta = contar(clasificar(productos).productos);
      expect(Math.min(cuenta.A, cuenta.B, cuenta.C), `ejercicio ${n}`).toBeGreaterThan(0);
    }
  });
  test("corrige el plan y no da por buena una casilla vacía", () => {
    const ejercicio = ejercicioPlan(3, "holgada");
    const { correcto } = corregirPlan(ejercicio, Array(4).fill({ requerido: "", produccion: "", final: "" }));
    expect(correcto.some((s) => s.final === 0)).toBe(true);
    expect(corregirPlan(ejercicio, Array(4).fill({ requerido: "", produccion: "", final: "" })).puntaje).toBe(0);
    const buenas = correcto.map((s) => ({ requerido: `${s.requerido}`, produccion: `${s.produccion}`, final: `${s.final}` }));
    expect(corregirPlan(ejercicio, buenas).puntaje).toBe(12);
    buenas[1].final = "999";
    expect(corregirPlan(ejercicio, buenas).aciertos[1]).toEqual([true, true, false]);
  });
  test("corrige el ABC en el orden del enunciado", () => {
    const ejercicio = ejercicioAbc(5);
    const { correcto } = corregirAbc(ejercicio, Array(5).fill({ valor: "", clase: "" }));
    expect(correcto.map((p) => p.nombre)).toEqual(ejercicio.map((p) => p.nombre));
    expect(corregirAbc(ejercicio, correcto.map((p) => ({ valor: `${p.valor}`, clase: p.clase }))).puntaje).toBe(10);
    expect(corregirAbc(ejercicio, Array(5).fill({ valor: "", clase: "" })).puntaje).toBe(0);
  });
});

test("el CSV se abre bien en una hoja de cálculo", () => {
  expect(armarCsv([["Producto", "Costo"], ['Cable "fino"; 2 mm', 1800.5], ["=SUMA(A1)", -3]])).toBe(
    'Producto;Costo\r\n"Cable ""fino""; 2 mm";1800,5\r\n\'=SUMA(A1);-3',
  );
});
