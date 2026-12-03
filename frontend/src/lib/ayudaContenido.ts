// Copia estatica de solo lectura para la pantalla de Ayuda. El calculo real
// vive en frontend/src/lib/server/diagnosticoEngine.ts (backend); este
// archivo no se importa desde ahi ni al reves, para no mezclar logica de
// dominio con texto de presentacion en el cliente.

export interface NivelDimensionInfo {
  nivel: string;
  descripcion: string;
  color: string;
}

export const NIVELES_DIMENSION: NivelDimensionInfo[] = [
  {
    nivel: "Alto",
    descripcion: "Puntaje de dimensión mayor o igual a 3.0 sobre 4.0.",
    color: "#00344C",
  },
  {
    nivel: "Medio",
    descripcion: "Puntaje de dimensión desde 2.0 y menor a 3.0.",
    color: "#FF8C12",
  },
  {
    nivel: "Bajo",
    descripcion: "Puntaje de dimensión menor a 2.0 (bloqueador activo).",
    color: "#BE1E2D",
  },
];

export interface NivelInnovacionInfo {
  nivel: string;
  rango: string;
  desde: number;
  hasta: number;
  color: string;
  descripcion: string;
}

export const NIVELES_INNOVACION: NivelInnovacionInfo[] = [
  {
    nivel: "Reactiva",
    rango: "menor a 45",
    desde: 25,
    hasta: 45,
    color: "#BE1E2D",
    descripcion: "La innovación ocurre de forma aislada y sin estructura clara.",
  },
  {
    nivel: "Operativa",
    rango: "45 a menor de 65",
    desde: 45,
    hasta: 65,
    color: "#FF8C12",
    descripcion:
      "Existen iniciativas y capacidades parciales, pero aún sin integración estratégica.",
  },
  {
    nivel: "Estructurada",
    rango: "65 a menor de 85",
    desde: 65,
    hasta: 85,
    color: "#00344C",
    descripcion:
      "La innovación comienza a gestionarse de forma consistente y alineada al negocio.",
  },
  {
    nivel: "Ecosistémica",
    rango: "85 o más",
    desde: 85,
    hasta: 100,
    color: "#425051",
    descripcion:
      "La organización cuenta con un sistema de innovación conectado, escalable y estratégico.",
  },
];

export const PESOS_INFO: Record<string, string> = {
  cultura: "14 %",
  equipos: "12 %",
  proyectos: "22 %",
  toma_decisiones: "18 %",
  colaboracion_externa: "12 %",
  estrategia_portafolio: "22 %",
};

export interface PatronInfo {
  orden: number;
  nombre: string;
  condicion: string;
  diagnostico: string;
  riesgo: string;
  intervencion: string;
}

export const PATRONES_INFO: PatronInfo[] = [
  {
    orden: 1,
    nombre: "Innovación Incipiente",
    condicion: "Ninguna dimensión llega a 2.0.",
    diagnostico: "Aún no hay un sistema de innovación en marcha.",
    riesgo: "Esfuerzos aislados que no tienen continuidad.",
    intervencion:
      "Sensibilizar a la dirección, nombrar responsables y lograr una primera victoria concreta.",
  },
  {
    orden: 2,
    nombre: "Innovación Bloqueada",
    condicion:
      "Toma de decisiones < 2.5, a no más de 0.5 de la dimensión más baja, y el promedio del resto la supera en 0.8 o más.",
    diagnostico:
      "Tienes condiciones para innovar, pero la toma de decisiones es el cuello de botella.",
    riesgo: "Las iniciativas se traban en aprobaciones y prioridades poco claras.",
    intervencion:
      "Definir criterios de priorización y acortar los tiempos de decisión para pilotos.",
  },
  {
    orden: 3,
    nombre: "Innovación Discursiva",
    condicion:
      "Cultura ≥ 3.2, Estrategia & Portafolio ≥ 3.2, Proyectos < 2.8 y brecha ≥ 1.0.",
    diagnostico:
      "Se habla y se valora la innovación, pero no se traduce en proyectos.",
    riesgo: "Quedarse en el discurso, sin impacto visible.",
    intervencion:
      "Armar un pipeline de pilotos de baja complejidad y medir aprendizajes.",
  },
  {
    orden: 4,
    nombre: "Innovación Operativa",
    condicion: "Proyectos ≥ 3.0, Equipos ≥ 3.0 y Estrategia & Portafolio < 2.8.",
    diagnostico:
      "Ejecutas iniciativas y mueves equipos, pero sin rumbo estratégico.",
    riesgo: "Esfuerzo e inversión dispersos, sin foco ni escala.",
    intervencion:
      "Conectar los proyectos con las prioridades del negocio y definir métricas de impacto.",
  },
  {
    orden: 5,
    nombre: "Innovación Ecosistémica Emergente",
    condicion:
      "Colaboración externa ≥ 3.4, Estrategia & Portafolio ≥ 3.2, brecha ≤ 0.6 y ninguna dimensión < 2.0.",
    diagnostico:
      "La innovación funciona ligada a la estrategia y a actores externos.",
    riesgo:
      "No capturar todo el valor por falta de escala o gestión del portafolio.",
    intervencion:
      "Escalar la innovación abierta y fortalecer las alianzas más productivas.",
  },
  {
    orden: 6,
    nombre: "Innovación Consolidada",
    condicion:
      "Promedio simple de las 6 dimensiones ≥ 3.0, brecha ≤ 1.0 y ninguna dimensión < 2.0.",
    diagnostico:
      "Sistema de innovación sólido y equilibrado en todas las capacidades.",
    riesgo: "Acomodarte en el nivel actual y no dar el siguiente salto.",
    intervencion:
      "Abrir la innovación al ecosistema y explorar nuevos modelos de negocio.",
  },
  {
    orden: 7,
    nombre: "Innovación Desbalanceada",
    condicion: "Al menos una dimensión ≥ 3.0 y al menos una < 2.0.",
    diagnostico:
      "Capacidades muy desiguales: fortalezas reales junto a vacíos críticos.",
    riesgo: "Lo fuerte no rinde del todo porque lo débil lo frena.",
    intervencion:
      "Nivelar las áreas rezagadas para que las fortalezas sostengan al conjunto.",
  },
  {
    orden: 8,
    nombre: "Innovación en Transición",
    condicion: "Patrón por defecto si no se cumple ninguna condición anterior.",
    diagnostico: "Perfil intermedio, sin una sola historia que lo explique.",
    riesgo: "Avanzar fragmentado, sin una prioridad clara.",
    intervencion:
      "Elegir la dimensión más crítica y ordenar una hoja de ruta por prioridades.",
  },
];

export const PLAYBOOK_QUICK_WINS: Record<string, string[]> = {
  cultura: [
    "Instalar desafíos internos orientados a problemas",
    "Activar champions de innovación",
    "Diseñar incentivos para experimentación",
  ],
  equipos: [
    "Crear equipo núcleo con ownership claro",
    "Definir roles para innovación transversal",
    "Fortalecer capacidades en métodos ágiles",
  ],
  proyectos: [
    "Diseñar pipeline de pilotos",
    "Implementar lógica de experimentación",
    "Medir aprendizaje e impacto de iniciativas",
  ],
  toma_decisiones: [
    "Establecer comité ágil de innovación",
    "Definir criterios de priorización",
    "Reducir tiempos de decisión para pilotos",
  ],
  colaboracion_externa: [
    "Mapear y activar aliados estratégicos",
    "Lanzar pilotos con actores externos",
    "Diseñar mecanismo de innovación abierta",
  ],
  estrategia_portafolio: [
    "Definir focos estratégicos de innovación",
    "Construir portafolio balanceado",
    "Conectar innovación con crecimiento",
  ],
};

// Valores alcanzables (multiplos de 1/3), ficticios.
export const PERFIL_EJEMPLO_RADAR: Record<string, number> = {
  cultura: 10 / 3,
  equipos: 8 / 3,
  proyectos: 2,
  toma_decisiones: 7 / 3,
  colaboracion_externa: 3,
  estrategia_portafolio: 11 / 3,
};
