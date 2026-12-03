"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertOctagon,
  Award,
  Building2,
  ClipboardList,
  Lightbulb,
  Loader2,
  Target,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DiagnosticoAdmin } from "@/services/adminDiagnosticos";
import { obtenerDiagnosticos } from "@/services/adminDiagnosticos";
import {
  COLOR_NIVEL,
  ETIQUETAS_DIMENSION,
  ICONOS_DIMENSION,
  ORDEN_DIMENSIONES,
  PALETA_ACENTOS,
} from "@/lib/dimensiones";
import {
  COLOR_NIVEL_MADUREZ,
  COLOR_SEMAFORO,
  ORDEN_SEMAFORO,
  TRAMOS_MEDIDOR,
  esV4,
  formatearIndice,
} from "@/lib/registrosDiagnostico";
import GaugeMadurez from "@/components/admin/GaugeMadurez";
import RadarTickDimension from "@/components/RadarTickDimension";
import DetalleDiagnosticoModal from "@/components/admin/DetalleDiagnosticoModal";
import {
  InsigniaIndice,
  InsigniaPatron,
  InsigniaSemaforo,
} from "@/components/admin/InsigniasRegistro";
import type { SeccionAdmin } from "@/components/admin/AdminSidebar";

const LIMITE_RESUMEN = 500;

function contarOrdenado(valores: string[]): [string, number][] {
  const conteo = new Map<string, number>();
  valores.forEach((v) => conteo.set(v, (conteo.get(v) ?? 0) + 1));
  return [...conteo.entries()].sort((a, b) => b[1] - a[1]);
}

type SeccionEnfocable = Exclude<
  SeccionAdmin,
  "resumen" | "registros" | "reportes" | "administradores" | "ayuda"
>;

interface ResumenGeneralProps {
  seccionEnfocada?: SeccionEnfocable | null;
  navKey?: number;
  onVerRegistros?: () => void;
}

export default function ResumenGeneral({
  seccionEnfocada = null,
  navKey = 0,
  onVerRegistros,
}: ResumenGeneralProps) {
  const [registros, setRegistros] = useState<DiagnosticoAdmin[]>([]);
  const [totalReal, setTotalReal] = useState(0);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [empresaEvolucion, setEmpresaEvolucion] = useState("");
  const [seleccionado, setSeleccionado] = useState<DiagnosticoAdmin | null>(
    null
  );

  useEffect(() => {
    async function cargar() {
      try {
        const pagina = await obtenerDiagnosticos({ tamanoPagina: LIMITE_RESUMEN });
        setRegistros(pagina.diagnosticos);
        setTotalReal(pagina.total);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Error al cargar diagnósticos."
        );
      } finally {
        setCargando(false);
      }
    }
    cargar();
  }, []);

  useEffect(() => {
    if (!seccionEnfocada || cargando) return;
    const elemento = document.getElementById(`resumen-${seccionEnfocada}`);
    elemento?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [seccionEnfocada, navKey, cargando]);

  const datos = useMemo(() => {
    if (registros.length === 0) {
      return null;
    }

    // Los agregados solo usan registros v4; los anteriores no son comparables.
    const v4 = registros.filter(esV4);
    const anteriores = registros.length - v4.length;
    const total = v4.length;

    const ultimosDiagnosticos = [...registros]
      .filter((r) => r.creadoEn)
      .sort(
        (a, b) =>
          new Date(b.creadoEn as string).getTime() -
          new Date(a.creadoEn as string).getTime()
      )
      .slice(0, 6);

    if (total === 0) {
      return { total, anteriores, ultimosDiagnosticos, agregados: null };
    }

    const empresasUnicas = new Set(v4.map((r) => r.empresa?.nombre)).size;
    const indicePromedio =
      v4.reduce((acc, r) => acc + r.resultado.indice, 0) / total;

    const patronesOrdenados = contarOrdenado(
      v4.map((r) => r.resultado.patron.nombre)
    );
    const nivelesOrdenados = contarOrdenado(
      v4.map((r) => r.resultado.nivel.nombre)
    );
    const criticasOrdenadas = contarOrdenado(
      v4.flatMap((r) => r.resultado.dimensionesCriticas)
    );
    const conteoCriticas = new Map(criticasOrdenadas);
    const dimensionCriticaFrecuente = criticasOrdenadas[0]?.[0] as
      | keyof typeof ETIQUETAS_DIMENSION
      | undefined;

    const promediosDim = Object.fromEntries(
      ORDEN_DIMENSIONES.map((clave) => [
        clave,
        v4.reduce((acc, r) => acc + r.resultado.puntajesDimension[clave], 0) /
          total,
      ])
    ) as Record<(typeof ORDEN_DIMENSIONES)[number], number>;

    const dimensionesRankeadas = ORDEN_DIMENSIONES.map((clave) => ({
      clave,
      etiqueta: ETIQUETAS_DIMENSION[clave],
      promedio: promediosDim[clave],
    })).sort((a, b) => b.promedio - a.promedio);

    const principalFortaleza = dimensionesRankeadas[0];
    const principalOportunidad =
      dimensionesRankeadas[dimensionesRankeadas.length - 1];

    const dimensionesDebiles = dimensionesRankeadas
      .slice(-2)
      .reverse()
      .map((d) => ({
        ...d,
        frecuenciaCritica: conteoCriticas.get(d.clave) ?? 0,
      }));

    const empresasCriticas = v4
      .filter((r) => r.resultado.nivel.id === "reactiva")
      .sort((a, b) => a.resultado.indice - b.resultado.indice)
      .slice(0, 5)
      .map((r) => ({
        id: r.id,
        nombre: r.empresa?.nombre ?? "Sin especificar",
        indice: r.resultado.indice,
      }));

    const datosRadar = ORDEN_DIMENSIONES.map((clave) => ({
      dimension: ETIQUETAS_DIMENSION[clave],
      score: Math.round(promediosDim[clave] * 100) / 100,
    }));

    const distribucionMadurez = TRAMOS_MEDIDOR.map((tramo) => ({
      rango: tramo.nombre,
      cantidad: v4.filter((r) => r.resultado.nivel.id === tramo.id).length,
      color: COLOR_NIVEL_MADUREZ[tramo.id],
    }));

    const distribucionSemaforo = ORDEN_SEMAFORO.map((color) => ({
      color,
      cantidad: v4.filter((r) => r.resultado.semaforo?.color === color).length,
    }));
    const sinSemaforo = v4.filter((r) => !r.resultado.semaforo).length;

    const distribucionPatrones = patronesOrdenados.map(
      ([nombre, cantidad], indice) => ({
        patron: nombre,
        cantidad,
        color: PALETA_ACENTOS[indice % PALETA_ACENTOS.length].hex,
      })
    );

    const matrizPrioridad = ORDEN_DIMENSIONES.map((clave) => ({
      x: Math.round(((4 - promediosDim[clave]) / 3) * 100),
      y: Math.round(((conteoCriticas.get(clave) ?? 0) / total) * 100),
      name: ETIQUETAS_DIMENSION[clave],
    }));

    return {
      total,
      anteriores,
      ultimosDiagnosticos,
      agregados: {
        v4,
        empresasUnicas,
        indicePromedio,
        patronFrecuente: patronesOrdenados[0]?.[0] ?? "-",
        patronFrecuentePct: Math.round(
          ((patronesOrdenados[0]?.[1] ?? 0) / total) * 100
        ),
        nivelFrecuente: nivelesOrdenados[0]?.[0] ?? "-",
        dimensionCriticaFrecuente: dimensionCriticaFrecuente
          ? ETIQUETAS_DIMENSION[dimensionCriticaFrecuente]
          : "-",
        dimensionCriticaFrecuenteCant: criticasOrdenadas[0]?.[1] ?? 0,
        dimensionesRankeadas,
        principalFortaleza,
        principalOportunidad,
        dimensionesDebiles,
        empresasCriticas,
        datosRadar,
        distribucionMadurez,
        distribucionSemaforo,
        sinSemaforo,
        distribucionPatrones,
        matrizPrioridad,
      },
    };
  }, [registros]);

  const registrosV4 = useMemo(() => registros.filter(esV4), [registros]);

  const empresasEvolucion = useMemo(() => {
    const nombres = new Set(
      registrosV4
        .map((r) => r.empresa?.nombre?.trim())
        .filter((nombre): nombre is string => Boolean(nombre))
    );
    return [...nombres].sort((a, b) => a.localeCompare(b, "es"));
  }, [registrosV4]);

  const evolucion = useMemo(() => {
    const registrosFiltrados = empresaEvolucion
      ? registrosV4.filter((r) => r.empresa?.nombre === empresaEvolucion)
      : registrosV4;

    return [...registrosFiltrados]
      .filter((r) => r.creadoEn)
      .sort(
        (a, b) =>
          new Date(a.creadoEn as string).getTime() -
          new Date(b.creadoEn as string).getTime()
      )
      .map((r, indice) => ({
        indice: indice + 1,
        fecha: new Date(r.creadoEn as string).toLocaleDateString("es-ES", {
          day: "2-digit",
          month: "2-digit",
        }),
        score: Math.round(r.resultado.indice * 10) / 10,
      }));
  }, [registrosV4, empresaEvolucion]);

  const tendenciaEvolucion =
    evolucion.length >= 2
      ? Math.round(
          (evolucion[evolucion.length - 1].score - evolucion[0].score) * 10
        ) / 10
      : null;

  if (cargando) {
    return (
      <div className="flex items-center gap-2 text-gris-medio">
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
        Cargando resumen...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-rojo-oscuro bg-rojo-oscuro/10 px-4 py-3 text-sm text-rojo-oscuro">
        {error}
      </div>
    );
  }

  if (!datos) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-2xl border border-gris-verde/40 bg-white p-12 text-center">
        <p className="font-heading text-lg text-gris-oscuro">
          Aún no hay diagnósticos registrados
        </p>
        <p className="text-sm text-gris-medio">
          En cuanto se envíen respuestas desde el cuestionario, aquí verás el
          resumen agregado.
        </p>
      </div>
    );
  }

  const avisoAnteriores =
    datos.anteriores > 0
      ? ` ${datos.anteriores} registro${datos.anteriores === 1 ? "" : "s"} con la metodología anterior se excluye${datos.anteriores === 1 ? "" : "n"} de los agregados (no comparables).`
      : "";

  if (!datos.agregados) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-gris-verde bg-white p-12 text-center">
        <p className="font-heading text-lg text-gris-oscuro">
          Aún no hay diagnósticos con la metodología v4
        </p>
        <p className="text-sm text-gris-medio">{avisoAnteriores.trim()}</p>
      </div>
    );
  }

  const a = datos.agregados;

  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-gris-medio">
        {registros.length} diagnósticos cargados: {datos.total} con la
        metodología v4 y {datos.anteriores} con la metodología anterior. Los
        agregados usan solo los v4.
        {totalReal > registros.length && (
          <>
            {" "}
            Mostrando los {registros.length} más recientes de {totalReal}{" "}
            totales.
          </>
        )}
      </p>

      <section
        className="animate-entrada flex flex-col gap-5"
        style={{ animationDelay: "0ms" }}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative flex items-center gap-4 overflow-hidden rounded-2xl border border-gris-verde/40 bg-white p-4 transition-shadow duration-200 hover:shadow-md">
            <span
              className="absolute inset-x-0 top-0 h-1 bg-rojo-brillante"
              aria-hidden="true"
            />
            <GaugeMadurez valor={a.indicePromedio} tamano={92} />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wide text-rojo-brillante">
                Índice promedio
              </p>
              <p className="font-heading text-2xl text-gris-oscuro">
                {formatearIndice(a.indicePromedio)}
                <span className="text-sm font-normal text-gris-medio">
                  /100
                </span>
              </p>
            </div>
          </div>

          <StatCard
            icono={ClipboardList}
            acentoIndice={1}
            etiqueta="Diagnósticos"
            valor={datos.total}
            detalle={`${a.empresasUnicas} empresas evaluadas`}
          />
          <StatCard
            icono={Award}
            acentoIndice={2}
            etiqueta="Patrón más frecuente"
            valor={a.patronFrecuente}
            valorPequeno
            detalle={`${a.patronFrecuentePct}% de los casos`}
          />
          <StatCard
            icono={AlertOctagon}
            acentoIndice={3}
            etiqueta="Dimensión más crítica"
            valor={a.dimensionCriticaFrecuente}
            valorPequeno
            detalle={`Crítica (incluye empates) en ${a.dimensionCriticaFrecuenteCant} de ${datos.total} diagnósticos`}
          />
        </div>

        <div className="rounded-2xl border border-gris-verde/40 bg-white p-5">
          <h2 className="mb-4 font-heading text-lg text-gris-oscuro">
            Estado de innovación
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            <InsightItem
              etiqueta="Nivel general"
              texto={`Índice promedio ${formatearIndice(
                a.indicePromedio
              )}/100. Nivel de madurez predominante: ${a.nivelFrecuente}.`}
            />
            <div>
              <p className="mb-1 text-[11px] font-bold uppercase tracking-wide text-gris-medio">
                Semáforo global
              </p>
              <div className="flex flex-wrap gap-3">
                {a.distribucionSemaforo.map((fila) => (
                  <span
                    key={fila.color}
                    className="inline-flex items-center gap-1.5 text-sm text-gris-oscuro"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: COLOR_SEMAFORO[fila.color] }}
                      aria-hidden="true"
                    />
                    {fila.color}: <span className="font-semibold">{fila.cantidad}</span>
                  </span>
                ))}
                {a.sinSemaforo > 0 && (
                  <span
                    title="Diagnósticos v4 guardados antes de adoptar el semáforo; no se recalculan."
                    className="text-sm text-gris-medio"
                  >
                    Sin semáforo: <span className="font-semibold">{a.sinSemaforo}</span>
                  </span>
                )}
              </div>
            </div>
            <InsightItem
              etiqueta="Principal fortaleza"
              texto={`${a.principalFortaleza.etiqueta} (${a.principalFortaleza.promedio.toFixed(
                2
              )}/4) es la dimensión mejor desarrollada en promedio.`}
              tono="positivo"
            />
            <InsightItem
              etiqueta="Principal oportunidad"
              texto={`${a.principalOportunidad.etiqueta} (${a.principalOportunidad.promedio.toFixed(
                2
              )}/4) concentra el mayor espacio de mejora.`}
              tono="atencion"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-gris-verde/40 bg-white p-5">
            <h3 className="mb-1 font-heading text-base text-gris-oscuro">
              Distribución de madurez
            </h3>
            <p className="mb-3 text-xs text-gris-medio">
              Diagnósticos por nivel de madurez (25–45–65–85–100).
            </p>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={a.distribucionMadurez}>
                  <CartesianGrid stroke="#EEEEE8" vertical={false} />
                  <XAxis
                    dataKey="rango"
                    tick={{ fill: "#425051", fontSize: 11 }}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fill: "#676E69", fontSize: 10 }}
                  />
                  <Tooltip
                    formatter={(valor) => [valor, "Empresas"]}
                    labelFormatter={(etiqueta) => `Nivel ${etiqueta}`}
                  />
                  <Bar dataKey="cantidad" radius={[6, 6, 0, 0]} barSize={44}>
                    {a.distribucionMadurez.map((fila) => (
                      <Cell key={fila.rango} fill={fila.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-gris-verde/40 bg-white p-5">
            <h3 className="mb-1 font-heading text-base text-gris-oscuro">
              Distribución por patrón
            </h3>
            <p className="mb-3 text-xs text-gris-medio">
              Diagnósticos por patrón asignado.
            </p>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={a.distribucionPatrones}
                  layout="vertical"
                  margin={{ left: 8 }}
                >
                  <XAxis
                    type="number"
                    allowDecimals={false}
                    tick={{ fill: "#676E69", fontSize: 10 }}
                  />
                  <YAxis
                    type="category"
                    dataKey="patron"
                    width={150}
                    tick={{ fill: "#425051", fontSize: 10 }}
                  />
                  <Tooltip />
                  <Bar dataKey="cantidad" radius={[0, 6, 6, 0]} barSize={18}>
                    {a.distribucionPatrones.map((fila) => (
                      <Cell key={fila.patron} fill={fila.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      <section
        id="resumen-dimensiones"
        className="animate-entrada scroll-mt-20"
        style={{ animationDelay: "70ms" }}
      >
        <SeccionTitulo icono={Target} titulo="Dimensiones" />
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-gris-verde/40 bg-white p-5">
            <h3 className="mb-3 font-heading text-base text-gris-oscuro">
              Perfil promedio por dimensión
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart
                  data={a.datosRadar}
                  outerRadius="60%"
                  margin={{ top: 24, right: 36, bottom: 24, left: 36 }}
                >
                  <PolarGrid stroke="#A4A49B" />
                  <PolarAngleAxis
                    dataKey="dimension"
                    tick={<RadarTickDimension />}
                  />
                  <PolarRadiusAxis
                    domain={[1, 4]}
                    ticks={[1, 2, 3, 4]}
                    tick={{ fill: "#676E69", fontSize: 9 }}
                  />
                  <Radar
                    dataKey="score"
                    stroke="#FE2800"
                    fill="#FE2800"
                    fillOpacity={0.32}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-gris-verde/40 bg-white p-5">
            <h3 className="mb-1 font-heading text-base text-gris-oscuro">
              Ranking de dimensiones
            </h3>
            <p className="mb-4 text-xs text-gris-medio">
              Promedio por dimensión, de mayor a menor desarrollo.
            </p>
            <div className="flex flex-col gap-4">
              {a.dimensionesRankeadas.map((d) => (
                <BarraDimension
                  key={d.clave}
                  clave={d.clave}
                  promedio={d.promedio}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="resumen-empresas"
        className="animate-entrada scroll-mt-20"
        style={{ animationDelay: "140ms" }}
      >
        <SeccionTitulo icono={Building2} titulo="Empresas" />
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-gris-verde/40 bg-white p-5">
            <h3 className="mb-1 font-heading text-base text-gris-oscuro">
              Mapa de calor por empresa
            </h3>
            <p className="mb-3 text-xs text-gris-medio">
              Nivel por dimensión — detecta patrones y focos de riesgo.
            </p>
            <div className="max-h-64 overflow-y-auto">
              <table className="w-full border-separate border-spacing-1 text-center text-[11px]">
                <thead>
                  <tr className="text-gris-medio">
                    <th className="text-left font-semibold">Empresa</th>
                    {ORDEN_DIMENSIONES.map((clave) => (
                      <th key={clave} className="font-semibold">
                        {ETIQUETAS_DIMENSION[clave].slice(0, 3)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {a.v4.map((registro) => (
                    <tr key={registro.id}>
                      <td className="max-w-[120px] truncate whitespace-nowrap px-1 text-left font-medium text-gris-oscuro">
                        {registro.empresa?.nombre}
                      </td>
                      {ORDEN_DIMENSIONES.map((clave) => {
                        const valor = registro.resultado.puntajesDimension[clave];
                        const nivel = registro.resultado.bandasDimension[clave];
                        return (
                          <td key={clave}>
                            <div
                              className="rounded font-bold"
                              style={{
                                background: COLOR_NIVEL[nivel],
                                color:
                                  nivel === "Medio" ? "#425051" : "#F2F3EE",
                                padding: "4px 2px",
                              }}
                            >
                              {valor.toFixed(2)}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-gris-medio">
              <LegendPunto color="#00344C" texto="Alto (≥3)" />
              <LegendPunto color="#FF8C12" texto="Medio (2–3)" />
              <LegendPunto color="#BE1E2D" texto="Bajo (<2)" />
            </div>
          </div>

          <div className="rounded-2xl border border-gris-verde/40 bg-white p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-heading text-base text-gris-oscuro">
                Últimos diagnósticos
              </h3>
              {onVerRegistros && (
                <button
                  type="button"
                  onClick={onVerRegistros}
                  className="text-xs font-semibold text-rojo-brillante hover:underline"
                >
                  Ver todos →
                </button>
              )}
            </div>
            <div className="flex max-h-64 flex-col divide-y divide-gris-verde/15 overflow-y-auto">
              {datos.ultimosDiagnosticos.map((registro) => {
                const fecha = registro.creadoEn
                  ? new Date(registro.creadoEn)
                  : null;
                return (
                  <button
                    key={registro.id}
                    type="button"
                    onClick={() => setSeleccionado(registro)}
                    className="flex items-center justify-between gap-3 py-2.5 text-left transition-colors hover:bg-off-white"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-gris-oscuro">
                        {registro.empresa?.nombre ?? "Sin especificar"}
                      </p>
                      <p className="truncate text-xs text-gris-medio">
                        {fecha && fecha.toLocaleDateString("es-ES")}
                      </p>
                      <div className="mt-1">
                        <InsigniaPatron registro={registro} />
                      </div>
                    </div>
                    <span className="flex shrink-0 flex-col items-end gap-1">
                      <InsigniaIndice registro={registro} />
                      <InsigniaSemaforo registro={registro} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        id="resumen-evolucion"
        className="animate-entrada scroll-mt-20"
        style={{ animationDelay: "210ms" }}
      >
        <SeccionTitulo icono={TrendingUp} titulo="Evolución" />
        <div className="rounded-2xl border border-gris-verde/40 bg-white p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <h3 className="font-heading text-base text-gris-oscuro">
                Evolución temporal
              </h3>
              {tendenciaEvolucion !== null && tendenciaEvolucion !== 0 && (
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold ${
                    tendenciaEvolucion > 0
                      ? "bg-azul/10 text-azul"
                      : "bg-rojo-oscuro/10 text-rojo-oscuro"
                  }`}
                >
                  {tendenciaEvolucion > 0 ? (
                    <TrendingUp className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <TrendingDown className="h-3 w-3" aria-hidden="true" />
                  )}
                  {tendenciaEvolucion > 0
                    ? `+${tendenciaEvolucion.toFixed(1)}`
                    : tendenciaEvolucion.toFixed(1)}{" "}
                  pts
                </span>
              )}
            </div>
            <select
              value={empresaEvolucion}
              onChange={(evento) => setEmpresaEvolucion(evento.target.value)}
              className="rounded-lg border border-gris-verde/40 bg-off-white px-3 py-1.5 text-sm text-gris-oscuro outline-none focus:border-rojo-brillante"
            >
              <option value="">General</option>
              {empresasEvolucion.map((nombre) => (
                <option key={nombre} value={nombre}>
                  {nombre}
                </option>
              ))}
            </select>
          </div>
          <div className="h-56 w-full">
            {evolucion.length === 0 ? (
              <div className="flex h-full items-center justify-center text-sm text-gris-medio">
                Sin datos suficientes para esta selección.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={evolucion}>
                  <CartesianGrid stroke="#EEEEE8" vertical={false} />
                  <XAxis
                    dataKey="fecha"
                    tick={{ fill: "#676E69", fontSize: 10 }}
                  />
                  <YAxis
                    domain={[25, 100]}
                    tick={{ fill: "#676E69", fontSize: 10 }}
                  />
                  <Tooltip formatter={(valor) => [valor, "Índice"]} />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#FE2800"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: "#FE2800" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </section>

      <section
        id="resumen-oportunidades"
        className="animate-entrada scroll-mt-20"
        style={{ animationDelay: "280ms" }}
      >
        <SeccionTitulo icono={Lightbulb} titulo="Oportunidades" />
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-gris-verde/40 bg-white p-5">
            <h3 className="mb-1 font-heading text-base text-gris-oscuro">
              Focos de atención
            </h3>
            <p className="mb-4 text-xs text-gris-medio">
              Puntos críticos derivados del conjunto de diagnósticos
              registrados.
            </p>

            <div className="flex flex-col gap-5">
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-gris-medio">
                  Dimensiones más débiles
                </p>
                <div className="flex flex-col gap-2">
                  {a.dimensionesDebiles.map((d) => (
                    <div
                      key={d.clave}
                      className="flex items-center justify-between gap-3 rounded-lg bg-rojo-oscuro/5 px-3 py-2"
                    >
                      <span className="text-sm font-medium text-gris-oscuro">
                        {d.etiqueta}
                      </span>
                      <span className="text-right text-xs text-gris-medio">
                        {d.promedio.toFixed(2)}/4 · crítica en{" "}
                        {d.frecuenciaCritica} de {datos.total}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-gris-medio">
                  Diagnósticos en nivel Reactiva (índice &lt;45)
                </p>
                {a.empresasCriticas.length === 0 ? (
                  <p className="text-sm text-gris-medio">
                    Ningún diagnóstico v4 está en nivel Reactiva.
                  </p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {a.empresasCriticas.map((empresa) => (
                      <div
                        key={empresa.id}
                        className="flex items-center justify-between gap-3 rounded-lg bg-off-white px-3 py-2"
                      >
                        <span className="truncate text-sm font-medium text-gris-oscuro">
                          {empresa.nombre}
                        </span>
                        <span className="shrink-0 rounded-full bg-rojo-oscuro/10 px-2 py-0.5 text-xs font-bold text-rojo-oscuro">
                          {formatearIndice(empresa.indice)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gris-verde/40 bg-white p-5">
            <h3 className="mb-1 font-heading text-base text-gris-oscuro">
              Matriz de prioridad por dimensión
            </h3>
            <p className="mb-3 text-xs text-gris-medio">
              Impacto (frecuencia como dimensión crítica) vs. esfuerzo
              estimado para intervenir.
            </p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart
                  margin={{ top: 10, right: 20, bottom: 10, left: 0 }}
                >
                  <CartesianGrid stroke="#EEEEE8" />
                  <XAxis
                    type="number"
                    dataKey="x"
                    domain={[0, 100]}
                    name="Esfuerzo"
                    tick={{ fill: "#676E69", fontSize: 10 }}
                  />
                  <YAxis
                    type="number"
                    dataKey="y"
                    domain={[0, 100]}
                    name="Impacto"
                    tick={{ fill: "#676E69", fontSize: 10 }}
                  />
                  <ReferenceLine x={50} stroke="#D8D8D0" strokeDasharray="4 4" />
                  <ReferenceLine y={50} stroke="#D8D8D0" strokeDasharray="4 4" />
                  <Tooltip
                    cursor={{ strokeDasharray: "3 3" }}
                    formatter={(valor, nombre) => [
                      valor,
                      nombre === "x" ? "Esfuerzo" : "Impacto",
                    ]}
                  />
                  <Scatter data={a.matrizPrioridad} fill="#FE2800">
                    {a.matrizPrioridad.map((punto, indice) => (
                      <Cell
                        key={punto.name}
                        fill={PALETA_ACENTOS[indice % PALETA_ACENTOS.length].hex}
                      />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {seleccionado && (
        <DetalleDiagnosticoModal
          registro={seleccionado}
          onCerrar={() => setSeleccionado(null)}
        />
      )}
    </div>
  );
}

interface StatCardProps {
  icono: typeof ClipboardList;
  acentoIndice: number;
  etiqueta: string;
  valor: string | number;
  detalle: string;
  valorPequeno?: boolean;
}

function StatCard({
  icono: Icono,
  acentoIndice,
  etiqueta,
  valor,
  detalle,
  valorPequeno,
}: StatCardProps) {
  const acento = PALETA_ACENTOS[acentoIndice % PALETA_ACENTOS.length];
  return (
    <div className="relative flex flex-col gap-2 overflow-hidden rounded-2xl border border-gris-verde/40 bg-white p-4 transition-shadow duration-200 hover:shadow-md">
      <span
        className={`absolute inset-x-0 top-0 h-1 ${acento.bg}`}
        aria-hidden="true"
      />
      <div className="flex items-center gap-2">
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-lg ${acento.tint} ${acento.text}`}
        >
          <Icono className="h-4 w-4" aria-hidden="true" />
        </span>
        <p className="text-[11px] font-bold uppercase tracking-wide text-gris-medio">
          {etiqueta}
        </p>
      </div>
      <p
        className={`font-heading text-gris-oscuro ${
          valorPequeno ? "text-lg" : "text-2xl"
        }`}
      >
        {valor}
      </p>
      <p className="text-xs text-gris-medio">{detalle}</p>
    </div>
  );
}

function LegendPunto({ color, texto }: { color: string; texto: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span
        className="h-2.5 w-2.5 rounded-sm"
        style={{ background: color }}
      />
      {texto}
    </span>
  );
}

interface SeccionTituloProps {
  icono: typeof ClipboardList;
  titulo: string;
}

function SeccionTitulo({ icono: Icono, titulo }: SeccionTituloProps) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gris-oscuro/5 text-gris-oscuro">
        <Icono className="h-4 w-4" aria-hidden="true" />
      </span>
      <h2 className="font-heading text-xl text-gris-oscuro">{titulo}</h2>
    </div>
  );
}

interface InsightItemProps {
  etiqueta: string;
  texto: string;
  tono?: "neutro" | "positivo" | "atencion";
}

function InsightItem({ etiqueta, texto, tono = "neutro" }: InsightItemProps) {
  const colorEtiqueta =
    tono === "positivo"
      ? "text-azul"
      : tono === "atencion"
        ? "text-rojo-oscuro"
        : "text-gris-medio";
  return (
    <div>
      <p
        className={`mb-1 text-[11px] font-bold uppercase tracking-wide ${colorEtiqueta}`}
      >
        {etiqueta}
      </p>
      <p className="text-sm leading-relaxed text-gris-oscuro">{texto}</p>
    </div>
  );
}

function BarraDimension({
  clave,
  promedio,
}: {
  clave: string;
  promedio: number;
}) {
  const Icono = ICONOS_DIMENSION[clave];
  // Promedio de puntajes: no tiene banda propia, se dibuja en escala 1-4 sin color de banda.
  const porcentaje = Math.min(100, Math.max(0, ((promedio - 1) / 3) * 100));
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gris-oscuro/5 text-gris-oscuro">
        <Icono className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-center justify-between gap-2 text-xs">
          <span className="truncate font-medium text-gris-oscuro">
            {ETIQUETAS_DIMENSION[clave]}
          </span>
          <span className="shrink-0 font-bold text-gris-oscuro">
            {promedio.toFixed(2)}
            <span className="font-normal text-gris-medio">/4</span>
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-gris-verde/15">
          <div
            className="h-full rounded-full"
            style={{ width: `${porcentaje}%`, background: "#425051" }}
          />
        </div>
      </div>
    </div>
  );
}
