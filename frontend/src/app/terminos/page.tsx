import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";
import type { Capitulo } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Términos y condiciones — Corporate Innovation Pista8",
  description:
    "Condiciones de uso de Corporate Innovation, la plataforma de diagnóstico de madurez en innovación corporativa de Pista8.",
};

const CAPITULOS: Capitulo[] = [
  {
    id: "titularidad",
    titulo: "Identificación y titularidad de la plataforma",
    parrafos: [
      "Corporate Innovation es una plataforma de diagnóstico de madurez en innovación corporativa. Pista8 es su titular y autor intelectual.",
      "La plataforma se presenta bajo la identidad «Corporate Innovation · Powered by Pista8».",
    ],
  },
  {
    id: "objeto",
    titulo: "Objeto y alcance del servicio",
    parrafos: [
      "La plataforma permite realizar un diagnóstico de madurez en innovación corporativa a partir de un cuestionario estructurado.",
      "Su objeto es ofrecer una lectura inicial de las capacidades de innovación de una organización, con fines de orientación y mejora.",
    ],
  },
  {
    id: "naturaleza",
    titulo: "Naturaleza del diagnóstico de innovación",
    parrafos: [
      "El diagnóstico es una herramienta de autoevaluación. No constituye una certificación, una auditoría ni una garantía de éxito de los proyectos de innovación.",
      "Los resultados dependen de la información proporcionada por quien responde.",
    ],
  },
  {
    id: "modelo",
    titulo: "Estructura del modelo de evaluación",
    parrafos: [
      "El diagnóstico se organiza en dieciocho preguntas distribuidas en seis dimensiones de la madurez en innovación.",
      "Las dimensiones evaluadas son: Cultura, Equipos, Proyectos, Toma de Decisiones, Colaboración Externa y Estrategia & Portafolio.",
    ],
  },
  {
    id: "participacion",
    titulo: "Participación y responsabilidad de quien responde",
    parrafos: [
      "El cuestionario debe ser respondido por una persona con capacidad de decisión sobre la empresa, capaz de aportar información veraz sobre sus prácticas.",
      "Quien responde asume la responsabilidad por la información que proporciona.",
    ],
  },
  {
    id: "veracidad",
    titulo: "Veracidad y calidad de la información proporcionada",
    parrafos: [
      "La calidad y utilidad de los resultados dependen de la veracidad y precisión de las respuestas.",
      "La información incompleta o inexacta puede dar lugar a resultados que no reflejen adecuadamente la situación de la organización.",
    ],
  },
  {
    id: "generacion",
    titulo: "Generación e interpretación de resultados",
    parrafos: [
      "Los resultados se calculan automáticamente a partir de las respuestas, mediante los servicios de cálculo de la plataforma.",
      "Se presentan al finalizar el cuestionario e incluyen un puntaje global, un puntaje por dimensión y recomendaciones orientativas.",
      "Deben interpretarse como una primera lectura, no como una conclusión definitiva.",
    ],
  },
  {
    id: "administracion",
    titulo: "Administración de los resultados por Pista8",
    parrafos: [
      "Los diagnósticos y resultados generados en esta plataforma son administrados por Pista8.",
      "Pista8 opera la herramienta y gestiona la información que produce a través de sus herramientas internas. El detalle se describe en la sección de administración de resultados de la plataforma.",
    ],
  },
  {
    id: "propiedad",
    titulo: "Propiedad intelectual",
    parrafos: [
      "Pista8 es titular y autor intelectual de la plataforma, incluyendo su diseño, estructura y desarrollo original.",
      "El detalle de la titularidad y el uso de recursos de terceros se describe en la sección de propiedad intelectual de la plataforma.",
    ],
  },
  {
    id: "uso-permitido",
    titulo: "Uso permitido de la plataforma",
    parrafos: [
      "La plataforma puede utilizarse para realizar diagnósticos, consultar resultados y descargar el informe correspondiente.",
      "El uso permitido es el previsto por la propia herramienta y no incluye la reproducción o redistribución de sus contenidos.",
    ],
  },
  {
    id: "usos-indebidos",
    titulo: "Usos indebidos",
    parrafos: [
      "No está permitido utilizar la plataforma para fines distintos de los previstos, acceder de forma no autorizada, extraer su contenido o su código, ni utilizarla de forma que pueda perjudicar a Pista8 o a terceros.",
      "Tampoco está permitida la reventa, la reutilización de la identidad visual ni la apropiación del modelo conceptual sin autorización.",
    ],
  },
  {
    id: "disponibilidad",
    titulo: "Disponibilidad y modificaciones del servicio",
    parrafos: [
      "La plataforma puede ser actualizada, ajustada o suspendida temporalmente para realizar mejoras o mantenimiento.",
      "Pista8 puede modificar las funcionalidades y los contenidos de la plataforma para mantener su correcto funcionamiento.",
    ],
  },
  {
    id: "terceros",
    titulo: "Recursos y servicios de terceros",
    parrafos: [
      "La plataforma incorpora recursos y servicios de terceros, como el material audiovisual de la portada, librerías de software y servicios en la nube.",
      "Estos recursos se utilizan conforme a sus propias licencias y condiciones, y Pista8 no asume derechos exclusivos sobre ellos.",
    ],
  },
  {
    id: "consultas",
    titulo: "Consultas y contacto institucional",
    parrafos: [
      "Para consultas sobre estas condiciones o sobre el uso de la plataforma, se puede contactar con Pista8.",
      "El contacto institucional es pista8aceleradora@gmail.com.",
    ],
  },
];

export default function TerminosPage() {
  return (
    <LegalPageLayout
      titulo="Términos y condiciones"
      descripcion="Condiciones de uso de Corporate Innovation, la plataforma de diagnóstico de madurez en innovación corporativa de Pista8."
      fecha="1 de diciembre de 2026"
      capitulos={CAPITULOS}
    />
  );
}
