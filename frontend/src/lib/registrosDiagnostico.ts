import type {
  ClaveDimension,
  ColorSemaforo,
  IdNivel,
  ResultadoDiagnostico,
  Semaforo,
} from "@/lib/diagnosticoContrato";
import type {
  EmpresaDiagnostico,
  PerfilDiagnostico,
} from "@/services/diagnostico";

// Campos de los diagnosticos guardados antes de la metodologia v4. Se conservan
// tal como se calcularon y nunca se comparan con el indice v4.
export interface ResultadoAnterior {
  puntaje: number | null;
  nivel: string | null;
  patron: string | null;
  puntajesDimension: Partial<Record<ClaveDimension, number>>;
}

interface RegistroBase {
  id: string;
  creadoEn: string | null;
  perfil: PerfilDiagnostico;
  empresa: EmpresaDiagnostico;
}

// Los v4 guardados antes de adoptar el semaforo lo tienen en null; no se recalcula en el cliente.
export type ResultadoGuardado = Omit<ResultadoDiagnostico, "semaforo"> & {
  semaforo: Semaforo | null;
};

export interface RegistroV4 extends RegistroBase {
  version: "v4";
  resultado: ResultadoGuardado;
}

export interface RegistroAnterior extends RegistroBase {
  version: "anterior";
  anterior: ResultadoAnterior;
}

export type RegistroDiagnostico = RegistroV4 | RegistroAnterior;

const NUMERO = (valor: unknown): number | null =>
  typeof valor === "number" && Number.isFinite(valor) ? valor : null;
const TEXTO = (valor: unknown): string | null =>
  typeof valor === "string" && valor.trim() ? valor : null;

export function normalizarRegistro(datos: Record<string, unknown>): RegistroDiagnostico {
  const base: RegistroBase = {
    id: String(datos.id ?? ""),
    creadoEn: TEXTO(datos.creadoEn),
    perfil: (datos.perfil ?? {}) as PerfilDiagnostico,
    empresa: (datos.empresa ?? { focos: [] }) as EmpresaDiagnostico,
  };
  const resultado = datos.resultado as ResultadoGuardado | undefined;
  if (TEXTO(datos.versionMetodologia) && resultado && typeof resultado === "object") {
    return { ...base, version: "v4", resultado };
  }
  const puntajes = (datos.scoresPorDimension ?? {}) as Record<string, unknown>;
  return {
    ...base,
    version: "anterior",
    anterior: {
      puntaje: NUMERO(datos.scoreTotal100),
      nivel: TEXTO(datos.nivelInnovacion),
      patron: TEXTO(datos.arquetipo),
      puntajesDimension: Object.fromEntries(
        Object.entries(puntajes).filter(([, valor]) => NUMERO(valor) !== null)
      ) as Partial<Record<ClaveDimension, number>>,
    },
  };
}

export function esV4(registro: RegistroDiagnostico): registro is RegistroV4 {
  return registro.version === "v4";
}

// Valores alcanzables del indice: multiplos de 1/12, por eso un decimal nunca
// redondea un valor por debajo de 45/65/85 hasta el corte.
export function formatearIndice(indice: number): string {
  return indice.toFixed(1);
}

export function formatearPuntaje(puntaje: number): string {
  return puntaje.toFixed(2);
}

export const COLOR_NIVEL_MADUREZ: Record<IdNivel, string> = {
  reactiva: "#BE1E2D",
  operativa: "#FF8C12",
  estructurada: "#00344C",
  ecosistemica: "#425051",
};

// El manual de marca no define un verde; se usa uno neutro solo para el estado Verde del semaforo.
export const COLOR_SEMAFORO: Record<ColorSemaforo, string> = {
  Rojo: "#BE1E2D",
  Amarillo: "#FF8C12",
  Verde: "#2E9E6B",
};

export const ORDEN_SEMAFORO: ColorSemaforo[] = ["Rojo", "Amarillo", "Verde"];

export const CLASES_NIVEL_MADUREZ: Record<IdNivel, string> = {
  reactiva: "bg-rojo-oscuro/10 text-rojo-oscuro",
  operativa: "bg-naranja/10 text-naranja",
  estructurada: "bg-azul/10 text-azul",
  ecosistemica: "bg-gris-oscuro/10 text-gris-oscuro",
};

// Solo para dibujar el medidor 25-100; el nivel siempre llega calculado desde el backend.
export const TRAMOS_MEDIDOR: { id: IdNivel; nombre: string; desde: number; hasta: number }[] = [
  { id: "reactiva", nombre: "Reactiva", desde: 25, hasta: 45 },
  { id: "operativa", nombre: "Operativa", desde: 45, hasta: 65 },
  { id: "estructurada", nombre: "Estructurada", desde: 65, hasta: 85 },
  { id: "ecosistemica", nombre: "Ecosistémica", desde: 85, hasta: 100 },
];
