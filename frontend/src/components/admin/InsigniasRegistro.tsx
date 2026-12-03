import type { RegistroDiagnostico } from "@/lib/registrosDiagnostico";
import {
  CLASES_NIVEL_MADUREZ,
  COLOR_NIVEL_MADUREZ,
  COLOR_SEMAFORO,
  esV4,
  formatearIndice,
} from "@/lib/registrosDiagnostico";

const COLOR_ANTERIOR = "#A4A49B";

export function colorBordeRegistro(registro: RegistroDiagnostico): string {
  return esV4(registro) ? COLOR_NIVEL_MADUREZ[registro.resultado.nivel.id] : COLOR_ANTERIOR;
}

export function InsigniaIndice({ registro }: { registro: RegistroDiagnostico }) {
  if (!esV4(registro)) {
    return (
      <span
        title="Calculado con la metodología anterior; no comparable con el índice v4."
        className="rounded-full border border-dashed border-gris-verde px-2.5 py-1 text-xs font-semibold text-gris-medio"
      >
        Anterior
      </span>
    );
  }
  const { indice, nivel } = registro.resultado;
  return (
    <span
      className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${CLASES_NIVEL_MADUREZ[nivel.id]}`}
    >
      {formatearIndice(indice)} · {nivel.nombre}
    </span>
  );
}

export function InsigniaSemaforo({ registro }: { registro: RegistroDiagnostico }) {
  if (!esV4(registro)) return null;
  if (!registro.resultado.semaforo) {
    return (
      <span
        title="Diagnóstico v4 guardado antes de adoptar el semáforo; no se recalcula."
        className="whitespace-nowrap text-xs text-gris-medio"
      >
        Sin semáforo
      </span>
    );
  }
  const { color } = registro.resultado.semaforo;
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-gris-oscuro">
      <span
        className="h-2.5 w-2.5 rounded-full"
        style={{ backgroundColor: COLOR_SEMAFORO[color] }}
        aria-hidden="true"
      />
      {color}
    </span>
  );
}

export function InsigniaPatron({ registro }: { registro: RegistroDiagnostico }) {
  const texto = esV4(registro)
    ? registro.resultado.patron.nombre
    : registro.anterior.patron ?? "-";
  return (
    <span
      className={`inline-block rounded-full border bg-off-white px-2.5 py-1 text-xs font-medium ${
        esV4(registro)
          ? "border-gris-verde/40 text-gris-oscuro"
          : "border-dashed border-gris-verde text-gris-medio"
      }`}
    >
      {texto}
    </span>
  );
}
