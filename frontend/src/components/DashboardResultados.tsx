"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Download,
  Loader2,
  MessageCircle,
} from "lucide-react";
import type { DiagnosticoResultado } from "@/services/diagnostico";
import ReporteDiagnostico from "@/components/ReporteDiagnostico";
import { formatearIndice } from "@/lib/registrosDiagnostico";

const WHATSAPP_NUMERO = "59162458885";
// El PDF se maqueta siempre con el layout de escritorio, sin importar el dispositivo.
const ANCHO_VENTANA_PDF = 1280;
const SEPARACION_BLOQUES_MM = 4;

interface BloquePdf {
  top: number;
  alto: number;
}

// Los graficos de Recharts tienen tamano fijo en pixeles al clonarse: se escalan
// por viewBox para que llenen su contenedor en el layout de escritorio.
function ajustarGraficosClonados(raiz: HTMLElement) {
  raiz.querySelectorAll<HTMLElement>(".recharts-wrapper").forEach((wrapper) => {
    wrapper.style.width = "100%";
    wrapper.style.height = "100%";
  });
  raiz.querySelectorAll<SVGSVGElement>("svg.recharts-surface").forEach((svg) => {
    const ancho = svg.getAttribute("width");
    const alto = svg.getAttribute("height");
    if (ancho && alto && !svg.getAttribute("viewBox")) {
      svg.setAttribute("viewBox", `0 0 ${ancho} ${alto}`);
    }
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
  });
}

// Dibuja un recorte horizontal del canvas capturado en la pagina actual del PDF,
// usado para paginar por bloque en vez de por corte fijo (evita partir tarjetas).
function dibujarBloquePdf(
  pdf: import("jspdf").jsPDF,
  canvasOrigen: HTMLCanvasElement,
  origenYPx: number,
  altoPx: number,
  x: number,
  y: number,
  anchoMm: number,
  altoMm: number
) {
  const recorte = document.createElement("canvas");
  recorte.width = canvasOrigen.width;
  recorte.height = Math.max(1, Math.round(altoPx));
  const ctx = recorte.getContext("2d");
  if (!ctx) {
    return;
  }
  ctx.drawImage(
    canvasOrigen,
    0,
    origenYPx,
    canvasOrigen.width,
    altoPx,
    0,
    0,
    canvasOrigen.width,
    altoPx
  );
  pdf.addImage(
    recorte.toDataURL("image/jpeg", 0.92),
    "JPEG",
    x,
    y,
    anchoMm,
    altoMm
  );
}

interface DashboardResultadosProps {
  resultado: DiagnosticoResultado;
  onReiniciar?: () => void;
}

export default function DashboardResultados({
  resultado,
  onReiniciar,
}: DashboardResultadosProps) {
  const contenidoRef = useRef<HTMLDivElement>(null);
  const [generandoPdf, setGenerandoPdf] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  if (!resultado?.resultado?.nivel || !resultado.resultado.patron) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center rounded-2xl border border-rojo-brillante/20 bg-white px-4 py-16 text-center shadow-sm mt-8">
        <AlertTriangle className="mb-4 h-12 w-12 text-rojo-brillante" />
        <h2 className="font-heading text-2xl text-gris-oscuro">
          Resultados incompletos
        </h2>
        <p className="mt-2 mb-6 max-w-md text-gris-medio">
          No pudimos renderizar el reporte porque los datos devueltos por el
          servidor están corruptos o incompletos.
        </p>
        {onReiniciar && (
          <button
            onClick={onReiniciar}
            className="rounded-full bg-rojo-brillante px-6 py-2.5 font-heading text-sm text-off-white transition-transform hover:scale-105"
          >
            Volver a intentar
          </button>
        )}
      </div>
    );
  }

  const { resultado: reporte } = resultado;
  const mensajeWhatsapp = encodeURIComponent(
    `Hola, soy ${resultado.perfil.nombre} de ${resultado.empresa.nombre}. ` +
      `Mi diagnóstico de innovación dio ${formatearIndice(reporte.indice)}/100 ` +
      `(${reporte.nivel.nombre}). Quiero agendar una conversación con Pista 8.`
  );
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMERO}?text=${mensajeWhatsapp}`;

  async function descargarPdf() {
    if (!contenidoRef.current || generandoPdf) {
      return;
    }
    setGenerandoPdf(true);
    try {
      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import("html2canvas-pro"),
        import("jspdf"),
      ]);

      const contenedor = contenidoRef.current;
      let anchoClon = 0;
      let bloques: BloquePdf[] = [];
      const canvas = await html2canvas(contenedor, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#f2f3ee",
        windowWidth: ANCHO_VENTANA_PDF,
        onclone: (_documento, clon) => {
          ajustarGraficosClonados(clon);
          const rectClon = clon.getBoundingClientRect();
          anchoClon = rectClon.width;
          // Los nodos del iframe clonado son de otro realm: instanceof HTMLElement no es fiable.
          bloques = (Array.from(clon.children) as HTMLElement[])
            .filter((elemento) => elemento.dataset?.pdfExcluir !== "true")
            .map((elemento) => {
              const rect = elemento.getBoundingClientRect();
              return { top: rect.top - rectClon.top, alto: rect.height };
            });
        },
      });

      const pxPorCss = canvas.width / anchoClon;

      const pdf = new jsPDF({ unit: "mm", format: "a4", compress: true });
      const anchoPagina = pdf.internal.pageSize.getWidth();
      const altoPagina = pdf.internal.pageSize.getHeight();
      const margen = 10;
      const anchoContenido = anchoPagina - margen * 2;
      const mmPorCss = anchoContenido / anchoClon;
      const altoUtil = altoPagina - margen * 2;

      let posicionY = margen;

      for (const { top: cssTop, alto: cssAlto } of bloques) {
        if (cssAlto <= 0) {
          continue;
        }
        const altoMm = cssAlto * mmPorCss;

        if (altoMm > altoUtil) {
          // Bloque mas alto que una pagina completa: se corta en tramos del
          // tamano util de pagina (unico caso donde no se evita el corte).
          let restanteCss = cssAlto;
          let offsetCss = 0;
          while (restanteCss > 0) {
            const parteCss = Math.min(restanteCss, altoUtil / mmPorCss);
            if (posicionY > margen) {
              pdf.addPage();
              posicionY = margen;
            }
            dibujarBloquePdf(
              pdf,
              canvas,
              (cssTop + offsetCss) * pxPorCss,
              parteCss * pxPorCss,
              margen,
              posicionY,
              anchoContenido,
              parteCss * mmPorCss
            );
            posicionY += parteCss * mmPorCss;
            offsetCss += parteCss;
            restanteCss -= parteCss;
          }
          continue;
        }

        if (posicionY > margen && posicionY + altoMm > altoPagina - margen) {
          pdf.addPage();
          posicionY = margen;
        }

        dibujarBloquePdf(
          pdf,
          canvas,
          cssTop * pxPorCss,
          cssAlto * pxPorCss,
          margen,
          posicionY,
          anchoContenido,
          altoMm
        );
        posicionY += altoMm + SEPARACION_BLOQUES_MM;
      }

      const nombreEmpresa = resultado.empresa.nombre
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      pdf.save(`diagnostico-innovacion-${nombreEmpresa || "pista8"}.pdf`);
    } finally {
      setGenerandoPdf(false);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 pb-28 sm:px-6 lg:px-8">
      <div ref={contenidoRef} className="flex flex-col gap-6 bg-off-white">
        <header className="flex flex-col items-center gap-2 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-rojo-brillante">
            Diagnóstico de Madurez en Innovación
          </p>
          <dl className="mt-2 flex w-full max-w-2xl flex-col divide-y divide-gris-verde/20 rounded-2xl border border-gris-verde/30 bg-white sm:flex-row sm:divide-x sm:divide-y-0">
            <div className="flex flex-1 flex-col items-center gap-0.5 px-6 py-4">
              <dt className="text-xs font-bold uppercase tracking-widest text-rojo-brillante">
                Empresa
              </dt>
              <dd className="font-heading text-base text-gris-oscuro">
                {resultado.empresa.nombre}
              </dd>
            </div>
            <div className="flex flex-1 flex-col items-center gap-0.5 px-6 py-4">
              <dt className="text-xs font-bold uppercase tracking-widest text-rojo-brillante">
                Responde
              </dt>
              <dd className="font-heading text-base text-gris-oscuro">
                {resultado.perfil.nombre}
              </dd>
            </div>
            <div className="flex flex-1 flex-col items-center gap-0.5 px-6 py-4">
              <dt className="text-xs font-bold uppercase tracking-widest text-rojo-brillante">
                Cargo
              </dt>
              <dd className="font-heading text-base text-gris-oscuro">
                {resultado.perfil.cargo === "Otro"
                  ? resultado.perfil.cargo_otro
                  : resultado.perfil.cargo}
              </dd>
            </div>
          </dl>
        </header>

        <ReporteDiagnostico resultado={reporte} />

        <section
          data-pdf-excluir="true"
          className="rounded-2xl bg-gris-oscuro p-8 text-center"
        >
          <h2 className="font-heading text-2xl text-off-white">
            Tu próximo paso con Pista 8
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-off-white/70">
            Este resultado es una primera lectura de la madurez de innovación
            de tu organización. Pista 8 puede ayudarte a profundizar las
            oportunidades identificadas y convertirlas en una hoja de ruta
            práctica.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-pulso mt-6 inline-flex items-center gap-2 rounded-full bg-rojo-brillante px-6 py-3 font-heading text-sm text-off-white transition-transform hover:scale-105"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Conversar con Pista 8
          </a>
        </section>
      </div>

      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={descargarPdf}
          disabled={generandoPdf}
          className="flex items-center justify-center gap-2 rounded-full border border-gris-oscuro/20 bg-white px-6 py-2.5 font-heading text-sm text-gris-oscuro transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {generandoPdf ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Download className="h-4 w-4" aria-hidden="true" />
          )}
          {generandoPdf ? "Generando PDF..." : "Descargar diagnóstico (PDF)"}
        </button>

        {onReiniciar && (
          <button
            type="button"
            onClick={onReiniciar}
            className="text-sm font-medium text-gris-medio underline underline-offset-4 hover:text-gris-oscuro"
          >
            Realizar otro diagnóstico
          </button>
        )}
      </div>
    </div>
  );
}
