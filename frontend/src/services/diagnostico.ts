import { getToken } from "firebase/app-check";
import { appCheck } from "@/lib/firebase";
import type {
  RespuestasDiagnostico,
  ResultadoDiagnostico,
} from "@/lib/diagnosticoContrato";

export type { RespuestasDiagnostico, ResultadoDiagnostico };

export interface PerfilDiagnostico {
  nombre: string;
  email: string;
  pais?: string;
  codigoPais?: string;
  telefono?: string;
  cargo: string;
  cargo_otro?: string;
}

export interface EmpresaDiagnostico {
  nombre: string;
  sector: string;
  sector_otro?: string;
  focos: string[];
}

export interface DiagnosticoPayload {
  perfil: PerfilDiagnostico;
  empresa: EmpresaDiagnostico;
  respuestas: RespuestasDiagnostico;
}

export interface DiagnosticoResultado {
  id: string;
  creadoEn: string;
  versionMetodologia: string;
  perfil: PerfilDiagnostico;
  empresa: EmpresaDiagnostico;
  resultado: ResultadoDiagnostico;
}

export async function enviarDiagnostico(
  payload: DiagnosticoPayload
): Promise<DiagnosticoResultado> {
  const headers: HeadersInit = { "Content-Type": "application/json" };
  if (appCheck) {
    try {
      const { token } = await getToken(appCheck);
      headers["X-Firebase-AppCheck"] = token;
    } catch (error) {
      console.error("No se pudo obtener el token de App Check:", error);
    }
  }

  const response = await fetch("/api/calcular-diagnostico", {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const cuerpoError = await response.json().catch(() => null);
    const mensaje =
      cuerpoError?.error || "Error desconocido al procesar el diagnóstico.";

    if (response.status === 400) {
      throw new Error(`Datos inválidos: ${mensaje}`);
    }
    if (response.status === 500) {
      throw new Error(`Error del servidor: ${mensaje}`);
    }
    throw new Error(`Error inesperado (HTTP ${response.status}): ${mensaje}`);
  }

  return response.json();
}
