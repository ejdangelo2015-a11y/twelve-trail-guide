import { describe, expect, it } from "vitest";
import {
  baseline,
  categories,
  procedures,
  searchProcedures,
  internalAccess,
  documentReview,
  legalContact,
} from "@/lib/guide";
describe("Reglas de la guía institucional", () => {
  it("usa un contacto ficticio sin habilitar envíos", () => {
    expect(legalContact.isFictional).toBe(true);
    expect(legalContact.email.endsWith(".example")).toBe(true);
    expect(legalContact.sendingEnabled).toBe(false);
  });
  it("asigna la aprobación y revisión al delegado sin aprobar las fichas automáticamente", () => {
    expect(documentReview.responsibleRole).toBe("registry-delegate");
    expect(documentReview.status).toBe("pending");
  });
  it("incluye ocho categorías con una o dos fichas por categoría", () => {
    expect(categories).toHaveLength(8);
    for (const c of categories) {
      const count = procedures.filter((p) => p.category === c.id).length;
      expect(count).toBeGreaterThanOrEqual(1);
      expect(count).toBeLessThanOrEqual(2);
    }
  });
  it.each(["rectificar partida", "pasaporte", "adición de apellido", "inscripción de nacimiento"])(
    "localiza la consulta clave %s",
    (query) => {
      expect(searchProcedures(query).length).toBeGreaterThan(0);
    },
  );
  it("no inventa un resultado para consultas no cubiertas", () => {
    expect(searchProcedures("apostilla intergaláctica")).toEqual([]);
  });
  it("filtra por categoría sin mezclar fichas", () => {
    const result = searchProcedures("pasaporte", "pasaportes");
    expect(result).toHaveLength(2);
    expect(result.every((p) => p.category === "pasaportes")).toBe(true);
    expect(searchProcedures("pasaporte", "nacimientos")).toEqual([]);
  });
  it("reserva el contenido interno cuando el acceso está apagado", () => {
    expect(internalAccess(false)).toBe("Contenido reservado a personal autorizado");
    expect(internalAccess(true)).not.toBe(internalAccess(false));
  });
  it("requiere fuente, alcance de mostrador y criterio legal en cada ficha", () => {
    for (const p of procedures) {
      expect(p.source).toMatch(/^https:\/\//);
      expect(p.desk.length).toBeGreaterThan(20);
      expect(p.legal.length).toBeGreaterThan(20);
    }
  });
  it("conserva las 18 consultas relevadas en octubre de 2026", () => {
    expect(baseline.consultations).toBe(18);
    expect(baseline.period).toBe("Octubre 2026");
  });
  it("conserva el 55,6 por ciento de bibliorato", () => {
    expect(baseline.binder).toBe(55.6);
  });
  it("conserva el 44,4 por ciento de derivaciones", () => {
    expect(baseline.legal).toBe(44.4);
  });
  it("conserva la demora promedio de 2,81 días", () => {
    expect(baseline.delay).toBe(2.81);
  });
});
