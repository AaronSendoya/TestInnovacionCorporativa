import { FieldValue } from "firebase-admin/firestore";
import { dbAdmin } from "@/lib/server/firebaseAdmin";
import { verificarAppCheck } from "@/lib/server/verificarAppCheck";
import { ErrorHttp } from "@/lib/server/httpError";
import {
  calcularDiagnostico,
  esObjetoValido,
  sanearEmpresa,
  sanearPerfil,
  validarPayload,
} from "@/lib/server/diagnosticoEngine";
import type { RespuestasDiagnostico } from "@/lib/diagnosticoContrato";

export async function POST(request: Request) {
  try {
    await verificarAppCheck(request);
  } catch (error) {
    const codigo = error instanceof ErrorHttp ? error.codigoHttp : 401;
    return Response.json({ error: (error as Error).message }, { status: codigo });
  }

  try {
    const cuerpo = await request.json().catch(() => null);
    if (!esObjetoValido(cuerpo)) {
      return Response.json(
        { error: "Cuerpo de la solicitud inválido o ausente." },
        { status: 400 }
      );
    }

    const { perfil, empresa, respuestas } = cuerpo as Record<string, unknown>;

    const errorValidacion = validarPayload(perfil, empresa, respuestas);
    if (errorValidacion) {
      return Response.json({ error: errorValidacion }, { status: 400 });
    }

    const resultado = calcularDiagnostico(respuestas as RespuestasDiagnostico);
    // Las 18 respuestas originales no se persisten en v4: no hay autorizacion institucional para conservarlas.
    const documento = {
      versionMetodologia: resultado.versionMetodologia,
      perfil: sanearPerfil(perfil as Record<string, unknown>),
      empresa: sanearEmpresa(empresa as Record<string, unknown>),
      resultado,
    };

    const docRef = await dbAdmin
      .collection("diagnosticos")
      .add({ ...documento, creadoEn: FieldValue.serverTimestamp() });

    return Response.json({
      id: docRef.id,
      ...documento,
      creadoEn: new Date().toISOString(),
    });
  } catch (error) {
    console.error(
      "Error al procesar diagnóstico:",
      error instanceof Error ? error.message : "error desconocido"
    );
    return Response.json(
      { error: "Fallo interno al evaluar respuestas." },
      { status: 500 }
    );
  }
}
