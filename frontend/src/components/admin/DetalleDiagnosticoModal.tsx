"use client";

import { createPortal } from "react-dom";
import { ArrowLeft, History, Zap } from "lucide-react";
import type { DiagnosticoAdmin } from "@/services/adminDiagnosticos";
import ReporteDiagnostico from "@/components/ReporteDiagnostico";
import {
  ETIQUETAS_DIMENSION,
  ORDEN_DIMENSIONES,
  unirEtiquetasDimension,
} from "@/lib/dimensiones";
import {
  esV4,
  formatearIndice,
  formatearPuntaje,
  type RegistroAnterior,
  type RegistroV4,
} from "@/lib/registrosDiagnostico";
import { InsigniaSemaforo } from "@/components/admin/InsigniasRegistro";

const TIPO_FORTALEZA: Record<string, string> = {
  consolidada: "Consolidada (≥3.0)",
  relativa: "Relativa (ninguna llega a 3.0)",
  ninguna: "Sin fortaleza diferenciada",
};

function DatosCalculo({ registro }: { registro: RegistroV4 }) {
  const r = registro.resultado;
  const datos: { etiqueta: string; valor: React.ReactNode }[] = [
    { etiqueta: "Versión metodológica", valor: r.versionMetodologia },
    { etiqueta: "Puntaje ponderado (1-4)", valor: r.ponderado.toFixed(4) },
    { etiqueta: "Índice (25-100)", valor: `${r.indice.toFixed(2)} (se muestra ${formatearIndice(r.indice)})` },
    { etiqueta: "Nivel", valor: r.nivel.nombre },
    { etiqueta: "Semáforo (Excel v4)", valor: <InsigniaSemaforo registro={registro} /> },
    { etiqueta: "Patrón", valor: r.patron.nombre },
    { etiqueta: "Brecha (máx - mín)", valor: formatearPuntaje(r.brecha) },
    {
      etiqueta: "Bloqueadores (<2.0)",
      valor: r.bloqueadores.length ? unirEtiquetasDimension(r.bloqueadores) : "Ninguno",
    },
    {
      etiqueta: r.dimensionesCriticas.length > 1 ? "Críticas (empate)" : "Crítica",
      valor: unirEtiquetasDimension(r.dimensionesCriticas),
    },
    { etiqueta: "Dimensión principal", valor: unirEtiquetasDimension([r.dimensionPrincipal]) },
    { etiqueta: "Fortalezas", valor: TIPO_FORTALEZA[r.fortalezas.tipo] ?? r.fortalezas.tipo },
    { etiqueta: "Oportunidades", valor: unirEtiquetasDimension(r.oportunidades) },
  ];
  return (
    <section className="rounded-2xl border-2 border-dashed border-gris-verde/40 bg-white p-5">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <h3 className="font-heading text-lg text-gris-oscuro">Datos de cálculo</h3>
        <span className="ml-auto shrink-0 rounded-full bg-gris-verde/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-gris-medio">
          Solo admin
        </span>
      </div>
      <dl className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {datos.map((dato) => (
          <div key={dato.etiqueta} className="rounded-lg bg-off-white px-3 py-2">
            <dt className="text-[10px] font-semibold uppercase tracking-wide text-gris-medio">
              {dato.etiqueta}
            </dt>
            <dd className="mt-0.5 text-sm font-medium text-gris-oscuro">{dato.valor}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function VistaAnterior({ registro }: { registro: RegistroAnterior }) {
  const { anterior } = registro;
  return (
    <section className="rounded-2xl border-2 border-dashed border-naranja/50 bg-white p-5">
      <div className="mb-3 flex items-center gap-2">
        <History className="h-5 w-5 text-naranja" aria-hidden="true" />
        <h3 className="font-heading text-lg text-gris-oscuro">Metodología anterior</h3>
      </div>
      <p className="mb-4 text-sm text-gris-medio">
        Este diagnóstico se calculó antes de la metodología v4 (promedio simple, cinco
        patrones). Sus resultados se conservan como se guardaron, no se recalculan y no
        son comparables con el índice ponderado actual.
      </p>
      <dl className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg bg-off-white p-3">
          <dt className="text-[10px] font-semibold uppercase tracking-wide text-gris-medio">
            Puntaje anterior
          </dt>
          <dd className="font-heading text-lg text-gris-oscuro">{anterior.puntaje ?? "—"}</dd>
        </div>
        <div className="rounded-lg bg-off-white p-3">
          <dt className="text-[10px] font-semibold uppercase tracking-wide text-gris-medio">
            Nivel asignado entonces
          </dt>
          <dd className="font-heading text-lg text-gris-oscuro">{anterior.nivel ?? "—"}</dd>
        </div>
        <div className="rounded-lg bg-off-white p-3">
          <dt className="text-[10px] font-semibold uppercase tracking-wide text-gris-medio">
            Patrón asignado entonces
          </dt>
          <dd className="font-heading text-lg text-gris-oscuro">{anterior.patron ?? "—"}</dd>
        </div>
      </dl>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {ORDEN_DIMENSIONES.map((clave) => {
          const valor = anterior.puntajesDimension[clave];
          return (
            <div key={clave} className="flex items-center justify-between rounded-lg border border-gris-verde/30 px-3 py-2 text-sm">
              <span className="text-gris-oscuro">{ETIQUETAS_DIMENSION[clave]}</span>
              <span className="font-semibold text-gris-oscuro">
                {typeof valor === "number" ? formatearPuntaje(valor) : "—"}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

interface DetalleDiagnosticoModalProps {
  registro: DiagnosticoAdmin;
  onCerrar: () => void;
}

export default function DetalleDiagnosticoModal({
  registro,
  onCerrar,
}: DetalleDiagnosticoModalProps) {
  const fecha = registro.creadoEn ? new Date(registro.creadoEn) : null;

  const sectorMostrado =
    registro.empresa.sector === "Otro"
      ? registro.empresa.sector_otro ?? registro.empresa.sector
      : registro.empresa.sector;

  const cargoMostrado =
    registro.perfil.cargo === "Otro"
      ? registro.perfil.cargo_otro
      : registro.perfil.cargo;

  const perfilEmpresa = [
    { etiqueta: "Sector", valor: sectorMostrado },
    { etiqueta: "Focos hoy", valor: (registro.empresa.focos ?? []).join(", ") },
    { etiqueta: "Metodología", valor: esV4(registro) ? `v4 (${registro.resultado.versionMetodologia})` : "Anterior" },
  ];

  return createPortal(
    <div className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col bg-off-white lg:left-64">
      <div className="flex shrink-0 items-center gap-3 border-b border-gris-verde/30 bg-white px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onCerrar}
          className="flex items-center gap-1.5 rounded-lg py-1.5 pr-2 text-sm font-medium text-gris-oscuro transition-colors hover:text-rojo-brillante"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Volver a Registros
        </button>
        <div className="ml-auto flex min-w-0 items-center gap-3">
          <p className="truncate text-sm font-medium text-gris-oscuro">
            {registro.empresa.nombre}
          </p>
          <p className="shrink-0 font-heading text-lg text-rojo-brillante">
            {esV4(registro) ? formatearIndice(registro.resultado.indice) : "—"}
            <span className="text-xs font-normal text-gris-medio">/100</span>
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-gris-medio">
            {sectorMostrado}
          </p>
          <h2 className="font-heading text-2xl text-gris-oscuro">
            {registro.empresa.nombre}
          </h2>
          <p className="mt-1 text-xs text-gris-medio">
            {registro.perfil.nombre} · {cargoMostrado} ·{" "}
            {registro.perfil.email}
            {fecha && (
              <>
                {" "}
                · {fecha.toLocaleDateString("es-ES")}{" "}
                {fecha.toLocaleTimeString("es-ES", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </>
            )}
          </p>
        </div>

        {esV4(registro) ? (
          <ReporteDiagnostico resultado={registro.resultado} />
        ) : (
          <VistaAnterior registro={registro} />
        )}

        <section className="rounded-2xl border border-gris-verde/40 bg-white p-5">
          <h3 className="mb-4 font-heading text-lg text-gris-oscuro">
            Perfil de la empresa
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {perfilEmpresa.map((item) => (
              <div
                key={item.etiqueta}
                className="rounded-lg border border-gris-verde/30 bg-off-white p-3"
              >
                <p className="text-[10px] font-semibold uppercase tracking-wide text-gris-medio">
                  {item.etiqueta}
                </p>
                <p className="mt-1 text-sm font-medium text-gris-oscuro">
                  {item.valor || "—"}
                </p>
              </div>
            ))}
          </div>
        </section>

        {esV4(registro) && <DatosCalculo registro={registro} />}

        {esV4(registro) && (
          <section className="rounded-2xl border-2 border-dashed border-gris-verde/40 bg-white p-5">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Zap
                className="h-5 w-5 shrink-0 text-rojo-brillante"
                aria-hidden="true"
              />
              <h3 className="font-heading text-lg text-gris-oscuro">
                Quick wins recomendados ·{" "}
                {unirEtiquetasDimension([registro.resultado.dimensionPrincipal])}
              </h3>
              <span className="ml-auto shrink-0 rounded-full bg-gris-verde/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-gris-medio">
                Solo admin
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {registro.resultado.quickWins.map((quickWin) => (
                <p
                  key={quickWin}
                  className="rounded-lg bg-off-white px-3 py-2 text-sm text-gris-oscuro"
                >
                  {quickWin}
                </p>
              ))}
            </div>
          </section>
        )}
        </div>
      </div>
    </div>,
    document.body
  );
}
