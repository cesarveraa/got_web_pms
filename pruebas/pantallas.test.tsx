import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { Calculadora } from "@/componentes/Calculadora";
import { Practica } from "@/componentes/Practica";
import { Simulador } from "@/componentes/Simulador";
import { INVENTARIO, inventario, PLAN, plan } from "@/lib/guardado";
import { corregirPlan, ejercicioPlan } from "@/lib/practica";

const ir = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: ir }) }));

beforeEach(() => {
  ir.mockClear();
  inventario.escribir(INVENTARIO);
  plan.escribir(PLAN);
});
afterEach(cleanup);

const casilla = (nombre: string) => screen.getByLabelText<HTMLInputElement>(nombre);
const boton = (nombre: string | RegExp) => screen.getByRole("button", { name: nombre });
const clases = () =>
  within(screen.getByRole("table", { name: /Tabla final/ })).getAllByRole("row").slice(1)
    .map((fila) => within(fila).getAllByRole("cell")[0].textContent).join("");

test("del enunciado a la clasificación", async () => {
  const u = userEvent.setup();
  render(<Calculadora />);
  await u.type(screen.getByRole("textbox", { name: "Pega aquí tu problema" }), "Producto X demanda 10 y cuesta 1; Producto Y demanda 100 y cuesta 9; Producto Z cuesta 7");
  await u.click(boton("Extraer datos del texto"));
  expect(casilla("Producto 2").value).toBe("Y");
  await u.click(boton("Calcular clasificación ABC"));
  expect(screen.getByRole("status").textContent).toMatch(/Fila 3: faltan datos/);
  expect(screen.queryByText("Clasificación calculada")).toBeNull();
  await u.type(casilla("Demanda anual 3"), "2");
  await u.click(boton("Calcular clasificación ABC"));
  expect(clases()).toBe("ACC");
});

test("el resultado sigue a la tabla y a los cortes", async () => {
  const u = userEvent.setup();
  render(<Calculadora />);
  await u.click(boton("Cargar ejemplo"));
  await u.click(boton("Calcular clasificación ABC"));
  expect(clases()).toBe("AAABBC");
  await u.clear(casilla("A hasta %"));
  await u.type(casilla("A hasta %"), "60");
  expect(clases()).toBe("ABBBBC");
  await u.click(boton("Quitar Motor M-01"));
  expect(screen.getByText("Tabla final, de mayor a menor valor")).toBeDefined();
  expect(clases()).toHaveLength(5);
  await u.clear(casilla("Costo unitario 1"));
  expect(screen.queryByText("Clasificación calculada")).toBeNull();
  expect(screen.getByRole("status").textContent).toMatch(/Fila 1/);
  await u.click(boton("Limpiar datos"));
  expect(casilla("Producto 1").value).toBe("");
  expect(casilla("A hasta %").value).toBe("80");
});

test("un producto clasificado pasa al simulador", async () => {
  const u = userEvent.setup();
  render(<Calculadora />);
  await u.click(boton("Calcular clasificación ABC"));
  await u.click(boton("Planificar P2"));
  expect(ir).toHaveBeenCalledWith("/plan#simulador");
  cleanup();
  render(<Simulador />);
  expect(casilla("Producto a fabricar").value).toBe("P2");
  expect([1, 2, 3, 4].map((s) => casilla(`Pronóstico de la semana ${s}`).value)).toEqual(["10", "9", "10", "9"]);
});

test("el simulador explica la semana y propone cómo evitar el desabasto", async () => {
  const u = userEvent.setup();
  render(<Simulador />);
  expect(screen.getByText(/Hay desabasto en las semanas 3 y 4/)).toBeDefined();
  expect(screen.getByText(/capacidad de 120 unidades por semana/)).toBeDefined();
  await u.click(boton("Ver la cuenta de la semana 4"));
  const cuenta = within(screen.getByRole("complementary"));
  expect(cuenta.getByText(/100 − \(-20\) =/).textContent).toBe("100 − (-20) = 120");
  expect(cuenta.getByText(/Faltan 20 unidades/)).toBeDefined();
  await u.click(screen.getByRole("checkbox"));
  expect(screen.getByText("El plan es factible.")).toBeDefined();
  await u.click(boton("Quitar la última"));
  expect(screen.getByRole("heading", { name: "Semana 3, paso a paso" })).toBeDefined();
});

test("una casilla sin número se avisa", async () => {
  const u = userEvent.setup();
  render(<Simulador />);
  expect(screen.queryByText(/casillas sin un número/)).toBeNull();
  await u.type(casilla("Pedidos de la semana 1"), "x");
  expect(screen.getByText(/casillas sin un número/)).toBeDefined();
  expect(casilla("Pedidos de la semana 1").getAttribute("aria-invalid")).toBe("true");
});

test("la práctica corrige y cambia de ejercicio", async () => {
  const u = userEvent.setup();
  render(<Practica />);
  const vacias = Array(4).fill({ requerido: "", produccion: "", final: "" });
  for (const [i, s] of corregirPlan(ejercicioPlan(1, "holgada"), vacias).correcto.entries()) {
    await u.type(casilla(`Regla de oro de la semana ${i + 1}`), `${s.requerido}`);
    await u.type(casilla(`Producción de la semana ${i + 1}`), `${s.produccion}`);
    await u.type(casilla(`Inventario final de la semana ${i + 1}`), `${s.final}`);
  }
  await u.click(boton("Verificar respuestas"));
  expect(screen.getByText("12 de 12")).toBeDefined();
  await u.click(boton("Nuevo ejercicio"));
  expect(casilla("Regla de oro de la semana 1").value).toBe("");
  await u.click(screen.getByLabelText("Análisis ABC"));
  await u.click(boton("Verificar respuestas"));
  expect(screen.getByText("0 de 10")).toBeDefined();
});

test("un dato guardado dañado no rompe la página", async () => {
  localStorage.setItem("operaciones.plan", JSON.stringify({ ...PLAN, semanas: [] }));
  localStorage.setItem("operaciones.inventario", "{{{");
  vi.resetModules();
  const nuevo = await import("@/lib/guardado");
  expect(nuevo.plan.leer()).toEqual(PLAN);
  expect(nuevo.inventario.leer()).toEqual(INVENTARIO);
});
