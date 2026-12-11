import assert from "node:assert/strict";
import test from "node:test";
import * as XLSX from "@e965/xlsx";
import { parseComponentExcel } from "../src/componentExcel.js";

function workbookBytes(rows) {
  const workbook = XLSX.utils.book_new();
  const sheet = XLSX.utils.aoa_to_sheet(rows);
  XLSX.utils.book_append_sheet(workbook, sheet, "Componentes");
  return XLSX.write(workbook, { type: "array", bookType: "xlsx" });
}

function legacyWorkbookBytes(rows) {
  const workbook = XLSX.utils.book_new();
  const sheet = XLSX.utils.aoa_to_sheet(rows);
  XLSX.utils.book_append_sheet(workbook, sheet, "Componentes");
  return XLSX.write(workbook, { type: "array", bookType: "xls" });
}

test("imports component, series, and part number using the requested Excel headings", () => {
  const data = workbookBytes([
    ["Descripción-componente", "N° de serie", "N° de parte"],
    ["Motor izquierdo", "000123", "PN-45"],
    ["", "", ""]
  ]);

  assert.deepEqual(parseComponentExcel(data), [
    { component: "Motor izquierdo", series: "000123", partNumber: "PN-45" }
  ]);
});

test("imports legacy XLS workbooks", () => {
  const data = legacyWorkbookBytes([
    ["Descripción-componente", "N° de serie", "N° de parte"],
    ["Bomba", "S-20", "P-30"]
  ]);

  assert.deepEqual(parseComponentExcel(data), [
    { component: "Bomba", series: "S-20", partNumber: "P-30" }
  ]);
});

test("accepts existing export headings and rejects missing required headings", () => {
  const existingExport = workbookBytes([
    ["Componente", "Serie", "N° DE PARTE"],
    ["Bomba", "S-20", "P-30"]
  ]);
  assert.deepEqual(parseComponentExcel(existingExport), [
    { component: "Bomba", series: "S-20", partNumber: "P-30" }
  ]);

  const missingPartNumber = workbookBytes([
    ["Descripción-componente", "N° de serie"],
    ["Bomba", "S-20"]
  ]);
  assert.throws(() => parseComponentExcel(missingPartNumber), /N° de parte/);
});
