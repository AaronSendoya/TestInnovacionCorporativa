import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";
import type { Capitulo } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Propiedad intelectual — Corporate Innovation Pista8",
  description:
    "Titularidad, autoría y utilización de los elementos originales que conforman Corporate Innovation Pista8.",
};

const CAPITULOS: Capitulo[] = [
  {
    id: "titular",
    titulo: "Identificación del titular",
    parrafos: [
      "Pista8 es la entidad titular de Corporate Innovation, una plataforma de diagnóstico de madurez en innovación corporativa. La plataforma se presenta públicamente bajo la identidad «Corporate Innovation · Powered by Pista8».",
      "Esta identificación permite reconocer a Pista8 como responsable de la concepción, el desarrollo y la operación de la herramienta, y como punto de contacto para las cuestiones institucionales relacionadas con ella.",
    ],
  },
  {
    id: "autoria",
    titulo: "Autoría y titularidad de la plataforma",
    parrafos: [
      "Pista8 es titular y autor intelectual de la plataforma, incluyendo su diseño, estructura y desarrollo original.",
      "La autoría comprende la idea, la organización de sus contenidos, la definición del modelo de evaluación y la materialización de la herramienta como una obra integrada.",
      "La titularidad recae sobre los elementos originales creados específicamente para la plataforma, sin que ello implique atribuirse derechos sobre recursos de terceros incorporados a ella.",
    ],
  },
  {
    id: "identidad-visual",
    titulo: "Identidad visual y elementos gráficos",
    parrafos: [
      "El logotipo, la paleta de colores, las tipografías de marca y la composición gráfica que distinguen a Corporate Innovation fueron desarrollados para Pista8 y forman parte de su identidad corporativa.",
      "Estos elementos sirven para identificar la plataforma y diferenciarla de otras iniciativas, y su utilización fuera de la plataforma requiere autorización de Pista8.",
    ],
  },
  {
    id: "diseno-interfaz",
    titulo: "Diseño y estructura de la interfaz",
    parrafos: [
      "La estructura de la portada, el recorrido del diagnóstico, la organización de los resultados y la jerarquía visual de cada pantalla constituyen un diseño original de la plataforma.",
      "La composición visual y la experiencia de navegación son parte del trabajo autoral de Pista8 y se consideran protegidos en su condición de obra original.",
    ],
  },
  {
    id: "desarrollo-software",
    titulo: "Desarrollo de software y componentes originales",
    parrafos: [
      "El código fuente y los componentes desarrollados específicamente para la plataforma, incluidos los de interfaz, la lógica de las preguntas y el cálculo de resultados, son obra original de Pista8 o de quienes hayan contribuido bajo su encargo.",
      "Las librerías, dependencias y servicios de terceros utilizados para su funcionamiento se emplean conforme a sus propias licencias y no se atribuyen a Pista8 como obra propia.",
    ],
  },
  {
    id: "modelo-conceptual",
    titulo: "Modelo conceptual y estructura del diagnóstico",
    parrafos: [
      "El modelo de dieciocho preguntas organizadas en seis dimensiones, junto con la interpretación de los resultados y la definición de niveles y arquetipos, es una construcción conceptual de Pista8.",
      "Esta metodología representa una aportación propia de la plataforma y forma parte de su valor institucional.",
    ],
  },
  {
    id: "uso-autorizado",
    titulo: "Uso autorizado de la plataforma",
    parrafos: [
      "La plataforma puede utilizarse para realizar diagnósticos de madurez en innovación corporativa, consultar los resultados generados y descargar el informe correspondiente.",
      "El uso autorizado es el previsto por la propia plataforma. No incluye la reproducción, redistribución ni transformación de sus elementos originales.",
    ],
  },
  {
    id: "uso-no-autorizado",
    titulo: "Reproducción, distribución y utilización no autorizada",
    parrafos: [
      "No está permitida la reproducción, distribución, modificación o utilización de la plataforma ni de sus elementos originales sin autorización previa de Pista8.",
      "Se incluye, sin limitarse a ello, la copia de textos, la reutilización de la identidad visual, la extracción del código y la apropiación del modelo conceptual.",
      "Quien desee utilizar alguno de estos elementos debe solicitarlo formalmente a Pista8.",
    ],
  },
  {
    id: "recursos-terceros",
    titulo: "Recursos de terceros y sus respectivas licencias",
    parrafos: [
      "La plataforma incorpora recursos de terceros que conservan sus propias licencias y condiciones de uso. Pista8 no reclama derechos exclusivos sobre ellos.",
    ],
    lista: [
      "El video del avión utilizado en la portada proviene de Pixabay y se utiliza bajo la Pixabay Content License; su crédito y licencia están documentados en el archivo de medios del proyecto.",
      "Las librerías, dependencias y servicios en la nube empleados para el funcionamiento de la plataforma se rigen por sus licencias respectivas.",
      "Las tipografías y otros recursos gráficos externos se utilizan conforme a las condiciones de sus titulares o distribuidores.",
    ],
  },
  {
    id: "consultas",
    titulo: "Consultas y solicitudes relacionadas con propiedad intelectual",
    parrafos: [
      "Para solicitudes de uso, aclaraciones sobre titularidad o cualquier otra consulta relacionada con propiedad intelectual, se puede contactar con Pista8.",
      "El contacto institucional es pista8aceleradora@gmail.com.",
    ],
  },
];

export default function PropiedadIntelectualPage() {
  return (
    <LegalPageLayout
      titulo="Propiedad intelectual"
      descripcion="Información sobre la titularidad, autoría y utilización de los elementos originales que conforman Corporate Innovation Pista8."
      fecha="1 de diciembre de 2026"
      capitulos={CAPITULOS}
    />
  );
}
