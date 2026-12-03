"use client";

import {
  BookOpenCheck,
  Compass,
  ExternalLink,
  Gauge,
  LayoutGrid,
  ListChecks,
  TrendingUp,
  Wrench,
} from "lucide-react";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import RadarTickDimension from "@/components/RadarTickDimension";
import {
  ETIQUETAS_DIMENSION,
  ICONOS_DIMENSION,
  ORDEN_DIMENSIONES,
  ROL_DIMENSION,
} from "@/lib/dimensiones";
import {
  NIVELES_DIMENSION,
  NIVELES_INNOVACION,
  PATRONES_INFO,
  PERFIL_EJEMPLO_RADAR,
  PESOS_INFO,
  PLAYBOOK_QUICK_WINS,
} from "@/lib/ayudaContenido";

function Paso({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <li className="list-decimal">
      <span className="font-semibold text-gris-oscuro">{titulo}</span>{" "}
      {children}
    </li>
  );
}

interface TarjetaProps {
  titulo: string;
  icono: React.ElementType;
  children: React.ReactNode;
}

function Tarjeta({ titulo, icono: Icono, children }: TarjetaProps) {
  return (
    <section className="rounded-2xl border border-gris-verde/40 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rojo-brillante/10 text-rojo-brillante">
          <Icono className="h-4 w-4" aria-hidden="true" />
        </span>
        <h2 className="font-heading text-lg text-gris-oscuro sm:text-xl">
          {titulo}
        </h2>
      </div>
      {children}
    </section>
  );
}

interface Tramo {
  etiqueta: string;
  rango: string;
  desde: number;
  hasta: number;
  color: string;
}

function BarraEscalonada({
  tramos,
  min,
  max,
}: {
  tramos: Tramo[];
  min: number;
  max: number;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex h-4 w-full overflow-hidden rounded-full bg-off-white">
        {tramos.map((tramo) => (
          <div
            key={tramo.etiqueta}
            style={{
              width: `${((tramo.hasta - tramo.desde) / (max - min)) * 100}%`,
              backgroundColor: tramo.color,
            }}
            title={`${tramo.etiqueta}: ${tramo.rango}`}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-1.5">
        {tramos.map((tramo) => (
          <div key={tramo.etiqueta} className="flex items-center gap-1.5 text-xs">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: tramo.color }}
              aria-hidden="true"
            />
            <span className="font-medium text-gris-oscuro">{tramo.etiqueta}</span>
            <span className="text-gris-medio">{tramo.rango}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const datosRadarEjemplo = ORDEN_DIMENSIONES.map((clave) => ({
  dimension: ETIQUETAS_DIMENSION[clave],
  score: PERFIL_EJEMPLO_RADAR[clave] ?? 0,
}));

export default function AyudaGuia() {
  return (
    <div className="animate-entrada flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-2xl text-gris-oscuro">
          Guía de interpretación del diagnóstico
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-gris-medio">
          Referencia de la metodología v4, las dimensiones, los patrones y
          los umbrales que usa el motor de diagnóstico para calificar la
          madurez de innovación de una empresa.
        </p>
      </div>

      <Tarjeta titulo="Metodología del diagnóstico" icono={BookOpenCheck}>
        <div className="flex flex-col gap-4 text-sm text-gris-medio">
          <p>
            El cuestionario evalúa 6 dimensiones con 3 preguntas cada una. Cada
            respuesta se pondera de 1 (capacidad nula) a 4 (capacidad
            sistemática).
          </p>
          <ol className="flex flex-col gap-2 pl-4">
            <Paso titulo="Puntaje por dimensión:">
              promedio de exactamente 3 respuestas enteras de 1 a 4 (escala
              1.0–4.0). Un cuestionario incompleto se rechaza; no se calculan
              promedios parciales.
            </Paso>
            <Paso titulo="Ponderado:">
              suma de cada puntaje por su peso (escala 1.0–4.0).
            </Paso>
            <Paso titulo="Índice de madurez:">
              ponderado × 25 (escala 25–100). Se calcula con precisión completa
              y se presenta con 1 decimal; los puntajes por dimensión, con 2.
            </Paso>
            <Paso titulo="Bandas por dimensión:">
              Bajo (&lt;2.0), Medio (2.0 a &lt;3.0) y Alto (≥3.0). Cada banda
              tiene una acción sugerida por dimensión. Una dimensión en banda
              Bajo es un bloqueador activo.
            </Paso>
            <Paso titulo="Dimensión crítica:">
              la de menor puntaje. Si hay empate, todas las empatadas son
              críticas y cada una recibe su acción inmediata. Cuando se
              necesita una sola (dimensión principal), se usa la primera en el
              orden Cultura, Equipos, Proyectos, Toma de decisiones,
              Colaboración externa, Estrategia &amp; Portafolio. La segunda
              prioridad es la siguiente dimensión más baja según ese mismo
              orden, sin repetir acciones.
            </Paso>
            <Paso titulo="Fortalezas:">
              dimensiones con puntaje ≥3.0 (fortaleza consolidada). Si ninguna
              llega, se reporta la más alta como fortaleza relativa, indicada
              como tal. Una dimensión que es oportunidad prioritaria nunca se
              presenta además como fortaleza.
            </Paso>
          </ol>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {ORDEN_DIMENSIONES.map((clave) => (
              <div
                key={clave}
                className="flex items-center justify-between gap-2 rounded-lg bg-off-white px-3 py-2 text-xs"
              >
                <span className="text-gris-oscuro">
                  {ETIQUETAS_DIMENSION[clave]}
                </span>
                <span className="font-semibold text-gris-oscuro">
                  {PESOS_INFO[clave]}
                </span>
              </div>
            ))}
          </div>
          <p className="rounded-lg bg-off-white px-3 py-2 text-xs">
            <span className="font-semibold text-gris-oscuro">
              Semáforo global:
            </span>{" "}
            según el puntaje ponderado (1–4): Rojo menor a 2.0, Amarillo desde
            2.0 y menor a 3.0, Verde desde 3.0.
          </p>
          <p className="rounded-lg bg-off-white px-3 py-2 text-xs">
            <span className="font-semibold text-gris-oscuro">
              Datos guardados:
            </span>{" "}
            por decisión institucional, no se conservan las 18 respuestas
            originales; se guardan los puntajes por dimensión y el resultado
            calculado.
          </p>
          <p className="rounded-lg bg-off-white px-3 py-2 text-xs">
            <span className="font-semibold text-gris-oscuro">
              Versión de metodología:
            </span>{" "}
            cada diagnóstico guarda la versión con que se calculó. Los
            registros anteriores a la v4 se marcan como «Anterior», se
            conservan tal como se calcularon, no se recalculan y se excluyen
            de los agregados del resumen.
          </p>
        </div>
      </Tarjeta>

      <Tarjeta titulo="Las 6 dimensiones" icono={LayoutGrid}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ORDEN_DIMENSIONES.map((clave) => {
            const Icono = ICONOS_DIMENSION[clave];
            return (
              <div
                key={clave}
                className="flex flex-col gap-2 rounded-xl border border-gris-verde/30 bg-off-white p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-azul">
                    <Icono className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="font-heading text-sm text-gris-oscuro">
                    {ETIQUETAS_DIMENSION[clave]}
                  </p>
                </div>
                <p className="text-xs text-gris-medio">
                  {ROL_DIMENSION[clave]}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-5 border-t border-gris-verde/20 pt-5">
          <p className="mb-1 text-xs font-bold uppercase tracking-wide text-gris-verde">
            Ejemplo ilustrativo
          </p>
          <p className="mb-3 text-xs text-gris-medio">
            Así se ve el gráfico de Perfil por Dimensión que recibe el usuario
            final. Los valores de este ejemplo son ficticios, solo para
            explicar cómo leerlo.
          </p>
          <div className="h-72 w-full sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart
                data={datosRadarEjemplo}
                outerRadius="62%"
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
                  tick={{ fill: "#676E69", fontSize: 10 }}
                />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#FE2800"
                  fill="#FE2800"
                  fillOpacity={0.35}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2 border-t border-gris-verde/20 pt-5 sm:grid-cols-3">
          {NIVELES_DIMENSION.map((nivel) => (
            <div
              key={nivel.nivel}
              className="flex items-center gap-2 rounded-lg bg-off-white px-3 py-2"
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: nivel.color }}
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-semibold text-gris-oscuro">
                  {nivel.nivel}
                </p>
                <p className="text-[11px] text-gris-medio">
                  {nivel.descripcion}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Tarjeta>

      <Tarjeta titulo="Nivel de madurez" icono={TrendingUp}>
        <p className="mb-4 text-sm text-gris-medio">
          Se asigna según el índice (25–100), independiente del patrón.
        </p>
        <BarraEscalonada
          min={25}
          max={100}
          tramos={NIVELES_INNOVACION.map((nivel) => ({
            etiqueta: nivel.nivel,
            rango: nivel.rango,
            desde: nivel.desde,
            hasta: nivel.hasta,
            color: nivel.color,
          }))}
        />
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {NIVELES_INNOVACION.map((nivel) => (
            <div
              key={nivel.nivel}
              className="rounded-lg border border-gris-verde/30 px-3 py-2"
            >
              <p className="text-xs font-semibold text-gris-oscuro">
                {nivel.nivel}{" "}
                <span className="font-normal text-gris-medio">
                  ({nivel.rango})
                </span>
              </p>
              <p className="mt-1 text-[11px] text-gris-medio">
                {nivel.descripcion}
              </p>
            </div>
          ))}
        </div>
      </Tarjeta>

      <Tarjeta titulo="Patrones de innovación" icono={Compass}>
        <p className="mb-4 text-sm text-gris-medio">
          El backend evalúa estas condiciones en orden estricto sobre los
          puntajes por dimensión: la primera que se cumple determina el
          patrón. La brecha es la diferencia entre la dimensión más alta y la
          más baja.
        </p>
        <div className="flex flex-col gap-3">
          {PATRONES_INFO.map((arquetipo) => (
            <div
              key={arquetipo.nombre}
              className="rounded-xl border border-gris-verde/30 bg-off-white p-4"
            >
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rojo-brillante font-heading text-xs text-off-white">
                  {arquetipo.orden}
                </span>
                <p className="font-heading text-sm text-gris-oscuro">
                  {arquetipo.nombre}
                </p>
                <span className="rounded-full bg-gris-verde/15 px-2 py-0.5 text-[10px] font-medium text-gris-medio">
                  {arquetipo.condicion}
                </span>
              </div>
              <dl className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
                <div>
                  <dt className="font-bold uppercase tracking-wide text-gris-verde">
                    Diagnóstico
                  </dt>
                  <dd className="mt-1 text-gris-medio">
                    {arquetipo.diagnostico}
                  </dd>
                </div>
                <div>
                  <dt className="font-bold uppercase tracking-wide text-gris-verde">
                    Riesgo principal
                  </dt>
                  <dd className="mt-1 text-gris-medio">{arquetipo.riesgo}</dd>
                </div>
                <div>
                  <dt className="font-bold uppercase tracking-wide text-gris-verde">
                    Intervención sugerida
                  </dt>
                  <dd className="mt-1 text-gris-medio">
                    {arquetipo.intervencion}
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </Tarjeta>

      <Tarjeta titulo="Dimensión crítica y Quick Wins" icono={Wrench}>
        <p className="mb-4 text-sm text-gris-medio">
          Quick Wins de cada dimensión. Los resultados proponen como
          acciones inmediatas el primero de cada dimensión crítica y, a corto
          plazo, el segundo y tercero de la dimensión principal más uno de la
          siguiente oportunidad.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ORDEN_DIMENSIONES.map((clave) => {
            const Icono = ICONOS_DIMENSION[clave];
            return (
              <div
                key={clave}
                className="rounded-xl border border-gris-verde/30 bg-off-white p-4"
              >
                <div className="mb-2 flex items-center gap-2">
                  <Icono className="h-4 w-4 text-azul" aria-hidden="true" />
                  <p className="font-heading text-sm text-gris-oscuro">
                    {ETIQUETAS_DIMENSION[clave]}
                  </p>
                </div>
                <ul className="flex flex-col gap-1.5">
                  {PLAYBOOK_QUICK_WINS[clave]?.map((accion) => (
                    <li
                      key={accion}
                      className="flex items-start gap-1.5 text-xs text-gris-medio"
                    >
                      <ListChecks
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gris-verde"
                        aria-hidden="true"
                      />
                      {accion}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Tarjeta>

      <div className="flex items-center gap-3 rounded-2xl border border-gris-verde/40 bg-off-white p-5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-azul">
          <Gauge className="h-4.5 w-4.5" aria-hidden="true" />
        </span>
        <p className="text-sm text-gris-medio">
          Consulta <span className="font-semibold text-gris-oscuro">Registros</span> para
          ver el detalle de cada diagnóstico y{" "}
          <span className="font-semibold text-gris-oscuro">Reportes</span> para
          exportarlos a Excel.
          <ExternalLink
            className="ml-1.5 inline h-3.5 w-3.5 text-gris-verde"
            aria-hidden="true"
          />
        </p>
      </div>
    </div>
  );
}
