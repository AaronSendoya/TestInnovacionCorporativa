"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ReferenceLine,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import { useState, type ReactNode } from "react";
import { AlertTriangle, Compass, Info } from "lucide-react";
import type { ClaveDimension } from "@/lib/diagnosticoContrato";
import MedidorMadurez from "@/components/MedidorMadurez";
import RadarTickDimension from "@/components/RadarTickDimension";
import {
  CLASES_BADGE_NIVEL,
  COLOR_NIVEL,
  ETIQUETAS_DIMENSION,
  ICONOS_DIMENSION,
  ORDEN_DIMENSIONES,
  ROL_DIMENSION,
  unirEtiquetasDimension,
} from "@/lib/dimensiones";
import {
  COLOR_NIVEL_MADUREZ,
  COLOR_SEMAFORO,
  formatearIndice,
  formatearPuntaje,
  type ResultadoGuardado,
} from "@/lib/registrosDiagnostico";

function Etiqueta({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-wide text-rojo-brillante">
      {children}
    </p>
  );
}

interface ReporteDiagnosticoProps {
  // Acepta tambien registros guardados, cuyo semaforo puede faltar.
  resultado: ResultadoGuardado;
}

// Bloques del reporte v4. Cada bloque es hijo directo del contenedor para que el
// PDF pagine por bloque sin partir tarjetas.
export default function ReporteDiagnostico({ resultado }: ReporteDiagnosticoProps) {
  const [anchoGrafico, setAnchoGrafico] = useState(480);
  const compacto = anchoGrafico < 420;
  const claves = ORDEN_DIMENSIONES;
  const puntaje = (clave: ClaveDimension) => resultado.puntajesDimension[clave];

  const datosRadar = claves.map((clave) => ({
    dimension: ETIQUETAS_DIMENSION[clave],
    puntaje: puntaje(clave),
  }));

  const datosBarras = [...claves]
    .sort((a, b) => puntaje(b) - puntaje(a))
    .map((clave) => ({
      dimension: ETIQUETAS_DIMENSION[clave],
      puntaje: puntaje(clave),
      banda: resultado.bandasDimension[clave],
      etiqueta: `${formatearPuntaje(puntaje(clave))} · ${resultado.bandasDimension[clave]}`,
    }));

  const { fortalezas, hojaDeRuta, patron, nivel, semaforo } = resultado;
  const textoFortalezas =
    fortalezas.tipo === "ninguna"
      ? "Ninguna dimensión se diferencia del resto como fortaleza."
      : unirEtiquetasDimension(fortalezas.dimensiones);

  return (
    <>
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-gris-verde/30 bg-white px-6 py-5 text-center shadow-sm">
          <Etiqueta>Índice de madurez</Etiqueta>
          <p className="font-heading text-5xl text-rojo-brillante">
            {formatearIndice(resultado.indice)}
            <span className="text-lg text-gris-medio"> /100</span>
          </p>
          <MedidorMadurez indice={resultado.indice} nivel={nivel} />
          <p
            className="font-heading text-2xl"
            style={{ color: COLOR_NIVEL_MADUREZ[nivel.id] }}
          >
            {nivel.nombre}
          </p>
          <p className="text-xs font-semibold uppercase tracking-wide text-gris-medio">
            {nivel.senal}
          </p>
          <p className="max-w-sm text-sm text-gris-oscuro">{nivel.descripcion}</p>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-gris-verde/30 bg-white px-6 py-5 shadow-sm">
          <Etiqueta>Patrón de innovación</Etiqueta>
          <h2 className="font-heading text-2xl text-gris-oscuro">{patron.nombre}</h2>
          <p className="text-sm font-medium text-gris-oscuro">{patron.titular}</p>
          <p className="rounded-lg bg-off-white px-3 py-2 text-sm text-gris-medio">
            {patron.lectura}
          </p>
          <p className="text-sm text-gris-oscuro">{patron.diagnostico}</p>
          {semaforo && (
            <div className="mt-auto flex items-center gap-2 text-sm text-gris-oscuro">
              <span
                className="h-3.5 w-3.5 shrink-0 rounded-full"
                style={{ backgroundColor: COLOR_SEMAFORO[semaforo.color] }}
                aria-hidden="true"
              />
              <span>
                Semáforo global: <span className="font-semibold">{semaforo.color}</span>{" "}
                <span className="text-xs text-gris-medio">
                  (puntaje ponderado {formatearPuntaje(resultado.ponderado)} /4)
                </span>
              </span>
            </div>
          )}
        </div>
      </section>

      <section className="rounded-2xl border border-gris-verde/40 bg-white p-5">
        <h2 className="mb-4 font-heading text-xl text-gris-oscuro">Resumen ejecutivo</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <Etiqueta>
              {resultado.dimensionesCriticas.length > 1
                ? "Dimensiones críticas (empate)"
                : "Dimensión crítica"}
            </Etiqueta>
            <p className="mt-1 text-sm font-semibold text-gris-oscuro">
              {unirEtiquetasDimension(resultado.dimensionesCriticas)}
            </p>
            <p className="text-xs text-gris-medio">
              Puntaje {formatearPuntaje(puntaje(resultado.dimensionPrincipal))} /4
            </p>
          </div>
          <div>
            <Etiqueta>
              {fortalezas.tipo === "relativa"
                ? "Mayor avance relativo"
                : "Capacidades más desarrolladas"}
            </Etiqueta>
            <p className="mt-1 text-sm font-semibold text-gris-oscuro">{textoFortalezas}</p>
            {fortalezas.tipo === "relativa" && (
              <p className="text-xs text-gris-medio">
                Ninguna dimensión alcanza todavía el nivel Alto (3,0); es un punto de
                partida, no una fortaleza consolidada.
              </p>
            )}
          </div>
          <div>
            <Etiqueta>Oportunidades prioritarias</Etiqueta>
            <p className="mt-1 text-sm font-semibold text-gris-oscuro">
              {unirEtiquetasDimension(resultado.oportunidades)}
            </p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-start gap-2 rounded-lg bg-off-white px-3 py-2 text-sm text-gris-oscuro">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-naranja" aria-hidden="true" />
            <span>
              <span className="font-semibold">Riesgo principal: </span>
              {patron.riesgo}
            </span>
          </div>
          <div className="flex items-start gap-2 rounded-lg bg-off-white px-3 py-2 text-sm text-gris-oscuro">
            <Compass className="mt-0.5 h-4 w-4 shrink-0 text-azul" aria-hidden="true" />
            <span>
              <span className="font-semibold">Intervención sugerida: </span>
              {patron.intervencion}
            </span>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-gris-verde/40 bg-white p-5">
          <h2 className="mb-1 font-heading text-xl text-gris-oscuro">Perfil por dimensión</h2>
          <p className="mb-2 text-xs text-gris-medio">Escala de 1 a 4.</p>
          <div className="h-72 w-full sm:h-80">
            <ResponsiveContainer
              width="100%"
              height="100%"
              onResize={(ancho) => setAnchoGrafico(ancho)}
            >
              <RadarChart
                data={datosRadar}
                outerRadius={compacto ? "66%" : "74%"}
                margin={{ top: 20, right: 28, bottom: 20, left: 28 }}
              >
                <PolarGrid stroke="#A4A49B" />
                <PolarAngleAxis dataKey="dimension" tick={<RadarTickDimension />} />
                <PolarRadiusAxis
                  domain={[1, 4]}
                  ticks={[1, 2, 3, 4]}
                  angle={90}
                  axisLine={false}
                  tick={{ fill: "#676E69", fontSize: 9 }}
                />
                <Radar
                  name="Puntaje"
                  dataKey="puntaje"
                  stroke="#FE2800"
                  fill="#FE2800"
                  fillOpacity={0.35}
                  isAnimationActive={false}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-2xl border border-gris-verde/40 bg-white p-5">
          <h2 className="mb-1 font-heading text-xl text-gris-oscuro">Ranking de dimensiones</h2>
          <p className="mb-2 text-xs text-gris-medio">
            Líneas de referencia: 2,0 (Medio) y 3,0 (Alto).
          </p>
          <div className="h-72 w-full sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={datosBarras}
                layout="vertical"
                margin={{ top: 16, left: 0, right: 4, bottom: 4 }}
              >
                <CartesianGrid horizontal={false} stroke="#E7E7E1" />
                <XAxis
                  type="number"
                  domain={[0, 4]}
                  ticks={[0, 1, 2, 3, 4]}
                  tick={{ fill: "#676E69", fontSize: 10 }}
                />
                <YAxis
                  yAxisId="dimension"
                  type="category"
                  dataKey="dimension"
                  width={compacto ? 96 : 112}
                  tick={{ fill: "#425051", fontSize: compacto ? 10 : 11 }}
                />
                {/* Puntaje y banda en un eje propio para que las lineas de referencia no los crucen. */}
                <YAxis
                  yAxisId="etiqueta"
                  orientation="right"
                  type="category"
                  dataKey="etiqueta"
                  width={84}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#425051", fontSize: compacto ? 10 : 11 }}
                />
                <ReferenceLine
                  yAxisId="dimension"
                  x={2}
                  stroke="#FF8C12"
                  strokeDasharray="4 3"
                  label={{ value: "2,0", position: "top", fill: "#FF8C12", fontSize: 10 }}
                />
                <ReferenceLine
                  yAxisId="dimension"
                  x={3}
                  stroke="#00344C"
                  strokeDasharray="4 3"
                  label={{ value: "3,0", position: "top", fill: "#00344C", fontSize: 10 }}
                />
                <Bar
                  yAxisId="dimension"
                  dataKey="puntaje"
                  radius={[0, 6, 6, 0]}
                  isAnimationActive={false}
                >
                  {datosBarras.map((fila) => (
                    <Cell key={fila.dimension} fill={COLOR_NIVEL[fila.banda]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-gris-verde/40 bg-white p-5">
        <h2 className="mb-4 font-heading text-xl text-gris-oscuro">Resultados por dimensión</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {claves.map((clave) => {
            const Icono = ICONOS_DIMENSION[clave];
            const banda = resultado.bandasDimension[clave];
            return (
              <div
                key={clave}
                className="flex flex-col gap-2 rounded-xl border border-gris-verde/30 bg-off-white p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icono className="h-4 w-4 text-rojo-brillante" aria-hidden="true" />
                    <p className="font-heading text-sm text-gris-oscuro">
                      {ETIQUETAS_DIMENSION[clave]}
                    </p>
                  </div>
                  <p className="font-heading text-lg text-gris-oscuro">
                    {formatearPuntaje(puntaje(clave))}
                    <span className="text-xs text-gris-medio">/4</span>
                  </p>
                </div>
                <span
                  className={`w-fit rounded-full px-2.5 py-0.5 text-xs font-semibold ${CLASES_BADGE_NIVEL[banda]}`}
                >
                  {banda}
                </span>
                <p className="text-xs italic text-gris-medio">{ROL_DIMENSION[clave]}</p>
                <p className="text-sm text-gris-oscuro">{resultado.accionesDimension[clave]}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-gris-verde/40 bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <Compass className="h-5 w-5 text-rojo-brillante" aria-hidden="true" />
          <h2 className="font-heading text-xl text-gris-oscuro">Hoja de ruta sugerida</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex flex-col gap-3 border-t-2 border-rojo-brillante pt-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-gris-oscuro">
              Acciones inmediatas
            </p>
            {hojaDeRuta.inmediatas.map((item) => (
              <div key={`${item.dimension}-${item.accion}`}>
                <p className="text-xs font-semibold uppercase text-gris-medio">
                  {ETIQUETAS_DIMENSION[item.dimension]}
                </p>
                <p className="text-sm text-gris-oscuro">{item.accion}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3 border-t-2 border-naranja pt-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-gris-oscuro">
              Corto plazo
            </p>
            {hojaDeRuta.cortoPlazo.map((item) => (
              <div key={`${item.dimension}-${item.accion}`}>
                <p className="text-xs font-semibold uppercase text-gris-medio">
                  {ETIQUETAS_DIMENSION[item.dimension]}
                </p>
                <p className="text-sm text-gris-oscuro">{item.accion}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3 border-t-2 border-gris-verde pt-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-gris-oscuro">
              Capacidades a construir
            </p>
            {hojaDeRuta.capacidades.map((item) => (
              <div key={`${item.dimension}-${item.accion}`}>
                <p className="text-xs font-semibold uppercase text-gris-medio">
                  {ETIQUETAS_DIMENSION[item.dimension]} · {item.banda}
                </p>
                <p className="text-sm text-gris-oscuro">{item.accion}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-4 flex items-start gap-2 text-xs text-gris-medio">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Este resultado es una lectura preliminar y orientativa, construida a partir de tus
          respuestas. Representa tu percepción y puede complementarse con la mirada de otras
          áreas y niveles de la organización.
        </p>
      </section>
    </>
  );
}
