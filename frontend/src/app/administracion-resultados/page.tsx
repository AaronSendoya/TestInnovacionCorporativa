import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";
import type { Capitulo } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Administración de resultados — Corporate Innovation Pista8",
  description:
    "Cómo se generan, presentan y administran los resultados del diagnóstico de madurez en innovación corporativa de Pista8.",
};

const CAPITULOS: Capitulo[] = [
  {
    id: "administracion",
    titulo: "Identificación de la administración",
    parrafos: [
      "Los diagnósticos y resultados generados en esta plataforma son administrados por Pista8.",
      "Esto significa que Pista8 es quien opera la herramienta, mantiene los mecanismos de cálculo y gestiona la información que la plataforma produce.",
    ],
  },
  {
    id: "naturaleza",
    titulo: "Naturaleza del diagnóstico",
    parrafos: [
      "El diagnóstico es una herramienta de autoevaluación de la madurez en innovación corporativa, orientada a identificar capacidades, oportunidades y áreas de mejora.",
      "No constituye una certificación, una auditoría ni una garantía de éxito de los proyectos de innovación. Ofrece una primera lectura de la madurez a partir de la información proporcionada.",
    ],
  },
  {
    id: "estructura",
    titulo: "Estructura de evaluación",
    parrafos: [
      "El diagnóstico se compone de dieciocho preguntas distribuidas en seis dimensiones. Cada dimensión aborda un aspecto distinto de la madurez en innovación.",
    ],
    lista: [
      "Cultura: prioridad estratégica y tolerancia al error.",
      "Equipos: estructuras multidisciplinarias con mandato claro.",
      "Proyectos: procesos de pilotaje y medición de impacto.",
      "Toma de Decisiones: agilidad, criterios y presupuesto para innovar.",
      "Colaboración Externa: alianzas, scouting e innovación abierta.",
      "Estrategia & Portafolio: vínculo con el plan estratégico y balance de horizontes.",
    ],
  },
  {
    id: "generacion",
    titulo: "Generación de resultados",
    parrafos: [
      "Los resultados se calculan a partir de las respuestas proporcionadas por la persona que completa el cuestionario.",
      "El sistema produce un puntaje global en una escala de 0 a 100, un puntaje por dimensión, el nivel de innovación, el arquetipo, las dimensiones críticas y recomendaciones orientativas.",
      "La generación es automática: se realiza mediante los servicios de cálculo de la plataforma a partir de la información ingresada.",
    ],
  },
  {
    id: "interpretacion",
    titulo: "Interpretación de los resultados",
    parrafos: [
      "Los resultados constituyen una primera lectura de la madurez en innovación y su utilidad depende de la veracidad de las respuestas.",
      "No reemplazan el criterio profesional ni un análisis en profundidad. Sirven como punto de partida para orientar decisiones y priorizar acciones.",
    ],
  },
  {
    id: "administracion-pista8",
    titulo: "Administración de los diagnósticos por Pista8",
    parrafos: [
      "Pista8 administra los diagnósticos y los resultados generados en la plataforma mediante sus herramientas internas.",
      "Esto implica que Pista8 gestiona la operación de la herramienta y la información que produce, de acuerdo con los procesos que tiene definidos.",
      "Este documento describe la naturaleza general de la administración y no detalla procedimientos específicos de revisión humana ni de validación externa, salvo que se encuentren documentados.",
    ],
  },
  {
    id: "gestion",
    titulo: "Gestión y consulta de información",
    parrafos: [
      "La información generada se gestiona mediante las herramientas internas de la plataforma.",
      "Quien completa el diagnóstico puede consultar sus resultados al finalizar el cuestionario y descargar un informe en formato PDF.",
      "Para consultas sobre la información o su tratamiento, se puede contactar con Pista8.",
    ],
  },
  {
    id: "alcance",
    titulo: "Alcance de los resultados",
    parrafos: [
      "El resultado refleja las respuestas proporcionadas en el momento en que se realiza el diagnóstico.",
      "No constituye una evaluación exhaustiva de la empresa ni una garantía de resultados de negocio. Su alcance es el de una herramienta de orientación.",
    ],
  },
  {
    id: "consultas",
    titulo: "Consultas y asistencia institucional",
    parrafos: [
      "Para consultas relacionadas con la generación, presentación o administración de los resultados, se puede contactar con Pista8.",
      "El contacto institucional es pista8aceleradora@gmail.com.",
    ],
  },
];

export default function AdministracionResultadosPage() {
  return (
    <LegalPageLayout
      titulo="Administración de resultados"
      descripcion="Conoce cómo se generan, presentan y administran los resultados obtenidos mediante el diagnóstico de madurez en innovación corporativa de Pista8."
      fecha="1 de diciembre de 2026"
      capitulos={CAPITULOS}
    />
  );
}
