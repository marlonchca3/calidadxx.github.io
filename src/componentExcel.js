import * as XLSX from "@e965/xlsx";

const HEADER_ALIASES = {
  component: ["descripcion componente", "componente"],
  series: ["n de serie", "numero de serie", "no de serie", "serie"],
  partNumber: ["n de parte", "numero de parte", "no de parte"]
};

function normalizeHeader(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

export function parseComponentExcel(data) {
  const workbook = XLSX.read(data, { type: "array" });
  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) {
    throw new Error("El archivo no contiene hojas para importar.");
  }

  const sheetRows = XLSX.utils.sheet_to_json(workbook.Sheets[firstSheetName], {
    header: 1,
    raw: false,
    defval: "",
    blankrows: false
  });
  const headers = sheetRows[0] || [];
  const headerIndexes = Object.fromEntries(
    Object.entries(HEADER_ALIASES).map(([field, aliases]) => [
      field,
      headers.findIndex((header) => aliases.includes(normalizeHeader(header)))
    ])
  );
  const missingHeaders = Object.entries(headerIndexes)
    .filter(([, index]) => index < 0)
    .map(([field]) => ({
      component: "Descripción-componente",
      series: "N° de serie",
      partNumber: "N° de parte"
    })[field]);

  if (missingHeaders.length) {
    throw new Error(`Faltan encabezados en la primera hoja: ${missingHeaders.join(", ")}.`);
  }

  return sheetRows.slice(1).flatMap((cells) => {
    const component = String(cells[headerIndexes.component] ?? "").trim();
    const series = String(cells[headerIndexes.series] ?? "").trim();
    const partNumber = String(cells[headerIndexes.partNumber] ?? "").trim();
    return component || series || partNumber ? [{ component, series, partNumber }] : [];
  });
}
