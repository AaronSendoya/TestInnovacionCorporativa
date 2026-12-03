import type { DiagnosticoAdmin } from "@/services/adminDiagnosticos";
import {
  ETIQUETAS_DIMENSION,
  ORDEN_DIMENSIONES,
  sectorDe,
  unirEtiquetasDimension,
} from "@/lib/dimensiones";
import { COLOR_SEMAFORO, esV4 } from "@/lib/registrosDiagnostico";
import type { ClaveDimension, ColorSemaforo } from "@/lib/diagnosticoContrato";

const COLOR_AZUL = "FF00344C";
const COLOR_GRIS_OSCURO = "FF425051";
const COLOR_OFF_WHITE = "FFF2F3EE";
const COLOR_BLANCO = "FFFFFFFF";
const COLOR_BORDE = "FFE0E0DA";

const TINTE_NIVEL: Record<string, { fill: string; font: string }> = {
  Reactiva: { fill: "FFFBDFDC", font: "FFBE1E2D" },
  Operativa: { fill: "FFFCEBD5", font: "FF9A5B0F" },
  Estructurada: { fill: "FFDCE8F0", font: "FF00344C" },
  "Ecosistémica": { fill: "FFE4E7E7", font: "FF425051" },
};

const FONT_BANDA: Record<string, string> = {
  Alto: "FF00344C",
  Medio: "FFB35900",
  Bajo: "FFBE1E2D",
};

interface ColumnaExcel {
  key: string;
  header: string;
  width: number;
  numFmt?: string;
}

const COLUMNAS: ColumnaExcel[] = [
  { key: "empresa", header: "Empresa", width: 24 },
  { key: "sector", header: "Sector", width: 16 },
  { key: "contacto", header: "Contacto", width: 20 },
  { key: "email", header: "Email", width: 28 },
  { key: "cargo", header: "Cargo", width: 18 },
  { key: "telefono", header: "Teléfono", width: 16 },
  { key: "metodologia", header: "Metodología", width: 12 },
  { key: "ponderado", header: "Puntaje ponderado (1-4)", width: 13, numFmt: "0.00" },
  { key: "indice", header: "Índice (25-100)", width: 12, numFmt: "0.0" },
  { key: "nivel", header: "Nivel de madurez", width: 15 },
  { key: "semaforo", header: "Semáforo", width: 11 },
  { key: "patron", header: "Patrón", width: 30 },
  ...ORDEN_DIMENSIONES.map((clave) => ({
    key: clave,
    header: ETIQUETAS_DIMENSION[clave],
    width: 12,
    numFmt: "0.00",
  })),
  { key: "criticas", header: "Dimensión(es) crítica(s)", width: 24 },
  { key: "fortalezas", header: "Fortalezas", width: 26 },
  { key: "oportunidades", header: "Oportunidades prioritarias", width: 26 },
  { key: "inmediatas", header: "Acciones inmediatas", width: 40 },
  { key: "cortoPlazo", header: "Acciones de corto plazo", width: 40 },
  { key: "capacidades", header: "Capacidades a construir", width: 40 },
  { key: "acciones", header: "Acción por dimensión (banda)", width: 60 },
  { key: "observacion", header: "Observación", width: 40 },
  { key: "fecha", header: "Fecha", width: 18, numFmt: "dd/mm/yyyy hh:mm" },
];

const TOTAL_COLUMNAS = COLUMNAS.length;

function telefonoDe(registro: DiagnosticoAdmin): string {
  if (!registro.perfil?.telefono) return "";
  const codigo = registro.perfil.codigoPais ?? "";
  return `${codigo} ${registro.perfil.telefono}`.trim();
}

function cargoDe(registro: DiagnosticoAdmin): string {
  return registro.perfil?.cargo === "Otro"
    ? registro.perfil?.cargo_otro ?? ""
    : registro.perfil?.cargo ?? "";
}

function filaDe(registro: DiagnosticoAdmin) {
  const fila: Record<string, string | number | Date | undefined> = {
    empresa: registro.empresa?.nombre ?? "",
    sector: sectorDe(registro) ?? "",
    contacto: registro.perfil?.nombre ?? "",
    email: registro.perfil?.email ?? "",
    cargo: cargoDe(registro),
    telefono: telefonoDe(registro),
    fecha: registro.creadoEn ? new Date(registro.creadoEn) : undefined,
  };

  if (!esV4(registro)) {
    const { anterior } = registro;
    fila.metodologia = "Anterior";
    fila.observacion =
      `Metodología anterior, no comparable: puntaje ${anterior.puntaje ?? "-"}, ` +
      `nivel ${anterior.nivel ?? "-"}, patrón ${anterior.patron ?? "-"}.`;
    for (const clave of ORDEN_DIMENSIONES) {
      fila[clave] = anterior.puntajesDimension[clave];
    }
    return fila;
  }

  const r = registro.resultado;
  fila.metodologia = r.versionMetodologia;
  fila.ponderado = r.ponderado;
  fila.indice = r.indice;
  fila.nivel = r.nivel.nombre;
  fila.semaforo = r.semaforo?.color ?? "Sin semáforo";
  fila.patron = r.patron.nombre;
  fila.criticas = unirEtiquetasDimension(r.dimensionesCriticas);
  fila.fortalezas =
    r.fortalezas.tipo === "relativa"
      ? `${unirEtiquetasDimension(r.fortalezas.dimensiones)} (relativa)`
      : unirEtiquetasDimension(r.fortalezas.dimensiones);
  fila.oportunidades = unirEtiquetasDimension(r.oportunidades);
  fila.inmediatas = r.hojaDeRuta.inmediatas.map((item) => item.accion).join(" | ");
  fila.cortoPlazo = r.hojaDeRuta.cortoPlazo.map((item) => item.accion).join(" | ");
  fila.capacidades = r.hojaDeRuta.capacidades
    .map((item) => `${ETIQUETAS_DIMENSION[item.dimension]}: ${item.accion}`)
    .join(" | ");
  fila.acciones = ORDEN_DIMENSIONES.map(
    (clave) =>
      `${ETIQUETAS_DIMENSION[clave]} (${r.bandasDimension[clave]}): ` +
      r.accionesDimension[clave]
  ).join(" | ");
  for (const clave of ORDEN_DIMENSIONES) {
    fila[clave] = r.puntajesDimension[clave];
  }
  return fila;
}

function bandaDe(registro: DiagnosticoAdmin, clave: ClaveDimension): string | undefined {
  return esV4(registro)
    ? registro.resultado.bandasDimension[clave]
    : undefined;
}

export async function generarLibroExcelRegistros(
  registros: DiagnosticoAdmin[]
): Promise<Blob> {
  const { default: ExcelJS } = await import("exceljs");

  const workbook = new ExcelJS.Workbook();
  workbook.creator = "Pista8";
  workbook.created = new Date();

  const hoja = workbook.addWorksheet("Registros", {
    views: [{ state: "frozen", ySplit: 3, xSplit: 1 }],
  });
  hoja.columns = COLUMNAS.map((columna) => ({
    key: columna.key,
    width: columna.width,
  }));

  // Fila 1: banda de titulo
  hoja.mergeCells(1, 1, 1, TOTAL_COLUMNAS);
  const celdaTitulo = hoja.getCell(1, 1);
  celdaTitulo.value = "Diagnóstico de Madurez en Innovación · Pista8";
  celdaTitulo.font = { bold: true, size: 13, color: { argb: COLOR_BLANCO } };
  celdaTitulo.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: COLOR_AZUL },
  };
  celdaTitulo.alignment = { vertical: "middle", horizontal: "left" };
  hoja.getRow(1).height = 26;

  // Fila 2: banda de subtitulo (fecha de exportacion y conteo)
  hoja.mergeCells(2, 1, 2, TOTAL_COLUMNAS);
  const celdaSubtitulo = hoja.getCell(2, 1);
  const fechaExportacion = new Date().toLocaleString("es-ES");
  celdaSubtitulo.value = `Exportado el ${fechaExportacion} · ${registros.length} diagnóstico${registros.length === 1 ? "" : "s"}`;
  celdaSubtitulo.font = { italic: true, size: 10, color: { argb: COLOR_GRIS_OSCURO } };
  celdaSubtitulo.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: COLOR_OFF_WHITE },
  };
  hoja.getRow(2).height = 18;

  // Fila 3: encabezados de columna
  const filaEncabezado = hoja.getRow(3);
  COLUMNAS.forEach((columna, indice) => {
    const celda = filaEncabezado.getCell(indice + 1);
    celda.value = columna.header;
    celda.font = { bold: true, size: 10, color: { argb: COLOR_BLANCO } };
    celda.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: COLOR_GRIS_OSCURO },
    };
    celda.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
    celda.border = {
      top: { style: "thin", color: { argb: COLOR_BORDE } },
      bottom: { style: "thin", color: { argb: COLOR_BORDE } },
    };
  });
  filaEncabezado.height = 28;

  registros.forEach((registro, indice) => {
    const fila = hoja.addRow(filaDe(registro));
    const esImpar = indice % 2 === 1;

    fila.eachCell({ includeEmpty: true }, (celda, numeroColumna) => {
      const columna = COLUMNAS[numeroColumna - 1];
      celda.border = {
        top: { style: "thin", color: { argb: COLOR_BORDE } },
        bottom: { style: "thin", color: { argb: COLOR_BORDE } },
        left: { style: "thin", color: { argb: COLOR_BORDE } },
        right: { style: "thin", color: { argb: COLOR_BORDE } },
      };
      if (columna?.numFmt) {
        celda.numFmt = columna.numFmt;
      }
      if (!celda.fill) {
        celda.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: esImpar ? COLOR_OFF_WHITE : COLOR_BLANCO },
        };
      }
    });

    const celdaSemaforo = fila.getCell("semaforo");
    const colorSemaforo = COLOR_SEMAFORO[celdaSemaforo.value as ColorSemaforo];
    if (colorSemaforo) {
      celdaSemaforo.font = { bold: true, color: { argb: `FF${colorSemaforo.slice(1)}` } };
      celdaSemaforo.alignment = { horizontal: "center" };
    }

    const celdaNivel = fila.getCell("nivel");
    const tinte = TINTE_NIVEL[celdaNivel.value as string];
    if (tinte) {
      celdaNivel.font = { bold: true, color: { argb: tinte.font } };
      celdaNivel.fill = { type: "pattern", pattern: "solid", fgColor: { argb: tinte.fill } };
      celdaNivel.alignment = { horizontal: "center" };
    }

    const celdaIndice = fila.getCell("indice");
    celdaIndice.font = { bold: true, color: { argb: tinte?.font ?? COLOR_GRIS_OSCURO } };
    celdaIndice.alignment = { horizontal: "center" };

    for (const clave of ORDEN_DIMENSIONES) {
      const celda = fila.getCell(clave);
      const banda = bandaDe(registro, clave);
      celda.font = { color: { argb: (banda && FONT_BANDA[banda]) || COLOR_GRIS_OSCURO } };
      celda.alignment = { horizontal: "center" };
    }
  });

  hoja.autoFilter = {
    from: { row: 3, column: 1 },
    to: { row: 3 + registros.length, column: TOTAL_COLUMNAS },
  };

  const buffer = await workbook.xlsx.writeBuffer();
  return new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
}
