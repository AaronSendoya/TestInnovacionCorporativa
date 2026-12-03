export type ClaveDimension =
  | "cultura"
  | "equipos"
  | "proyectos"
  | "toma_decisiones"
  | "colaboracion_externa"
  | "estrategia_portafolio";

export type Banda = "Bajo" | "Medio" | "Alto";

export type IdNivel = "reactiva" | "operativa" | "estructurada" | "ecosistemica";

export type IdPatron =
  | "incipiente"
  | "bloqueada"
  | "discursiva"
  | "operativa"
  | "ecosistemica_emergente"
  | "consolidada"
  | "desbalanceada"
  | "transicion";

// Unico metodo vigente en v4 (Excel, por puntaje ponderado).
export type MetodoSemaforo = "excel_v4";

export type ColorSemaforo = "Rojo" | "Amarillo" | "Verde";

export type RespuestasDiagnostico = Record<ClaveDimension, number[]>;

export interface NivelMadurez {
  id: IdNivel;
  nombre: string;
  senal: string;
  descripcion: string;
}

export interface PatronDiagnostico {
  id: IdPatron;
  nombre: string;
  titular: string;
  lectura: string;
  diagnostico: string;
  riesgo: string;
  intervencion: string;
}

export interface AccionRuta {
  dimension: ClaveDimension;
  accion: string;
}

export interface CapacidadRuta extends AccionRuta {
  banda: Banda;
}

export interface Fortalezas {
  // "relativa": ninguna dimension llega a 3.0; se muestran las de mayor avance relativo.
  // "ninguna": perfil plano o todas las candidatas ya figuran como oportunidades.
  tipo: "consolidada" | "relativa" | "ninguna";
  dimensiones: ClaveDimension[];
}

export interface Semaforo {
  metodo: MetodoSemaforo;
  color: ColorSemaforo;
}

export interface ResultadoDiagnostico {
  versionMetodologia: string;
  puntajesDimension: Record<ClaveDimension, number>;
  bandasDimension: Record<ClaveDimension, Banda>;
  accionesDimension: Record<ClaveDimension, string>;
  ponderado: number;
  indice: number;
  nivel: NivelMadurez;
  patron: PatronDiagnostico;
  brecha: number;
  bloqueadores: ClaveDimension[];
  dimensionesCriticas: ClaveDimension[];
  dimensionPrincipal: ClaveDimension;
  fortalezas: Fortalezas;
  oportunidades: ClaveDimension[];
  quickWins: string[];
  hojaDeRuta: {
    inmediatas: AccionRuta[];
    cortoPlazo: AccionRuta[];
    capacidades: CapacidadRuta[];
  };
  semaforo: Semaforo;
}
