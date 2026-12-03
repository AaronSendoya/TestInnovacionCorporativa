import type {
  AccionRuta,
  Banda,
  CapacidadRuta,
  ClaveDimension,
  ColorSemaforo,
  Fortalezas,
  IdPatron,
  NivelMadurez,
  PatronDiagnostico,
  RespuestasDiagnostico,
  ResultadoDiagnostico,
  Semaforo,
} from "../diagnosticoContrato";

export const TELEFONO_REGEX = /^[0-9]{6,12}$/;
export const CODIGO_PAIS_REGEX = /^\+[0-9]{1,4}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const NOMBRE_REGEX = /^[A-Za-zÀ-ÿ\s'-]+$/;

const VOCALES = new Set("aeiouyáéíóúAEIOUYÁÉÍÓÚ".split(""));

// Palabra sin ninguna vocal (incluyendo "y") entre 5+ letras: casi imposible
// en un nombre/palabra real, muy común al presionar teclas al azar.
function tieneVocalesInsuficientes(palabra: string): boolean {
  const letras = [...palabra].filter((c) => /[a-zA-ZÀ-ÿ]/.test(c));
  if (letras.length < 5) return false;
  return !letras.some((c) => VOCALES.has(c));
}

// Un mismo par de letras dominando la palabra (ej. "sdsdsd..."): tipico de
// pasar los dedos por teclas vecinas del teclado.
function tieneBigramaRepetido(palabra: string): boolean {
  const normalizada = palabra.toLowerCase();
  if (normalizada.length < 5) return false;
  const conteo = new Map<string, number>();
  for (let i = 0; i < normalizada.length - 1; i++) {
    const bigrama = normalizada.slice(i, i + 2);
    conteo.set(bigrama, (conteo.get(bigrama) ?? 0) + 1);
  }
  const totalBigramas = normalizada.length - 1;
  const maxRepeticiones = Math.max(...conteo.values());
  return maxRepeticiones >= 3 && maxRepeticiones / totalBigramas >= 0.25;
}

// Un patron corto (1 a 3 caracteres) que se repite y cubre casi toda la
// palabra (ej. "asdasdasd", "aaaaaa").
function tienePatronCorto(palabra: string): boolean {
  const normalizada = palabra.toLowerCase();
  if (normalizada.length < 6) return false;
  for (let longitudPatron = 1; longitudPatron <= 3; longitudPatron++) {
    const patron = normalizada.slice(0, longitudPatron);
    let coincidencias = 0;
    for (let i = 0; i + longitudPatron <= normalizada.length; i += longitudPatron) {
      if (normalizada.slice(i, i + longitudPatron) === patron) {
        coincidencias += longitudPatron;
      }
    }
    if (coincidencias / normalizada.length >= 0.7) {
      return true;
    }
  }
  return false;
}

export function pareceTextoAleatorio(texto: string): boolean {
  const palabras = texto.trim().split(/\s+/);
  return palabras.some(
    (palabra) =>
      tieneVocalesInsuficientes(palabra) ||
      tieneBigramaRepetido(palabra) ||
      tienePatronCorto(palabra)
  );
}

export const VERSION_METODOLOGIA = "v4";

export const ORDEN_DIMENSIONES: readonly ClaveDimension[] = [
  "cultura",
  "equipos",
  "proyectos",
  "toma_decisiones",
  "colaboracion_externa",
  "estrategia_portafolio",
];

export const PREGUNTAS_POR_DIMENSION = 3;

// Pesos en centesimas para operar con enteros exactos (Excel v4, Equivalencias!G15:G20).
export const PESOS_CENTESIMAS: Readonly<Record<ClaveDimension, number>> = {
  cultura: 14,
  equipos: 12,
  proyectos: 22,
  toma_decisiones: 18,
  colaboracion_externa: 12,
  estrategia_portafolio: 22,
};

// Excel v4, Resultados!Q15:Q31.
export const PARAMETROS_PATRON = {
  umbralIncipiente: 2.0,
  umbralBloqueoDecisiones: 2.5,
  margenBloqueo: 0.5,
  brechaBloqueo: 0.8,
  umbralCulturaAlta: 3.2,
  umbralEstrategiaAlta: 3.2,
  umbralProyectosBajos: 2.8,
  umbralProyectosAltos: 3.0,
  umbralEquiposAltos: 3.0,
  umbralEstrategiaBaja: 2.8,
  umbralColaboracionAlta: 3.4,
  umbralEstrategiaEco: 3.2,
  brechaEcosistema: 0.6,
  brechaDiscursiva: 1.0,
  consolidadaMedia: 3.0,
  consolidadaBrecha: 1.0,
  desbalanceFuerte: 3.0,
  desbalanceDebil: 2.0,
  desbalanceMin: 1,
} as const;

export const UMBRALES_BANDA = { bajoMenorQue: 2.0, medioMenorQue: 3.0 } as const;
export const UMBRAL_BLOQUEADOR = 2.0;
export const UMBRAL_FORTALEZA = 3.0;
export const CORTES_NIVEL = { operativa: 45, estructurada: 65, ecosistemica: 85 } as const;

// Semaforo adoptado para v4: el del Excel (Resultados), por puntaje ponderado.
// La alternativa de "salud del sistema" de la herramienta app.js se descarto por no coincidir con el Excel.
export const REGLAS_SEMAFORO = { rojoPonderadoMenorQue: 2.0, verdePonderadoDesde: 3.0 } as const;

export const NOMBRES_DIMENSION: Readonly<Record<ClaveDimension, string>> = {
  cultura: "Cultura",
  equipos: "Equipos",
  proyectos: "Proyectos",
  toma_decisiones: "Toma de decisiones",
  colaboracion_externa: "Colaboración externa",
  estrategia_portafolio: "Estrategia & Portafolio",
};

// Excel v4, Equivalencias!F25:H28 (senal) y Guia de interpretacion!C29:D32 (descripcion).
const NIVELES: readonly NivelMadurez[] = [
  {
    id: "reactiva",
    nombre: "Reactiva",
    senal: "Responde, no lidera",
    descripcion: "La innovación ocurre de forma aislada y sin estructura clara.",
  },
  {
    id: "operativa",
    nombre: "Operativa",
    senal: "Ejecuta, pero sin sistema",
    descripcion:
      "Existen iniciativas y capacidades parciales, pero aún sin integración estratégica.",
  },
  {
    id: "estructurada",
    nombre: "Estructurada",
    senal: "Ya hay proceso",
    descripcion:
      "La innovación comienza a gestionarse de forma consistente y alineada al negocio.",
  },
  {
    id: "ecosistemica",
    nombre: "Ecosistémica",
    senal: "Integra actores y escala",
    descripcion:
      "La organización cuenta con un sistema de innovación conectado, escalable y estratégico.",
  },
];

type NarrativaPatron = Omit<PatronDiagnostico, "id">;

// Excel v4, Arquetipos!A2:E9. Titulares: config.js (texts.headlines) de la herramienta de referencia.
export const NARRATIVAS_PATRON: Readonly<Record<IdPatron, NarrativaPatron>> = {
  incipiente: {
    nombre: "Innovación Incipiente",
    titular:
      "Estás en el punto de partida; el foco es poner los primeros cimientos del sistema de innovación.",
    diagnostico: "Aún no hay un sistema de innovación en marcha.",
    riesgo: "Esfuerzos aislados que no tienen continuidad.",
    intervencion:
      "Sensibilizar a la dirección, nombrar responsables y lograr una primera victoria concreta.",
    lectura:
      "Qué es: aún no hay un sistema de innovación en marcha. Por qué te salió: ninguna capacidad llega a 2,0.",
  },
  bloqueada: {
    nombre: "Innovación Bloqueada",
    titular:
      "La capacidad para innovar existe, pero la toma de decisiones la está frenando.",
    diagnostico:
      "Tienes condiciones para innovar, pero la toma de decisiones es el cuello de botella.",
    riesgo: "Las iniciativas se traban en aprobaciones y prioridades poco claras.",
    intervencion:
      "Definir criterios de priorización y acortar los tiempos de decisión para pilotos.",
    lectura:
      "Qué es: tienes con qué innovar, pero decidir frena todo. Por qué te salió: Decisiones es tu punto más bajo y el resto está claramente por encima.",
  },
  discursiva: {
    nombre: "Innovación Discursiva",
    titular: "Hay ambición por innovar; el reto es convertir el discurso en ejecución.",
    diagnostico: "Se habla y se valora la innovación, pero no se traduce en proyectos.",
    riesgo: "Quedarse en el discurso, sin impacto visible.",
    intervencion: "Armar un pipeline de pilotos de baja complejidad y medir aprendizajes.",
    lectura:
      "Qué es: se habla de innovar más de lo que se ejecuta. Por qué te salió: Cultura y Estrategia altas, Proyectos bajo.",
  },
  operativa: {
    nombre: "Innovación Operativa",
    titular: "Ejecutas innovación; el salto pendiente es darle dirección y portafolio.",
    diagnostico: "Ejecutas iniciativas y mueves equipos, pero sin rumbo estratégico.",
    riesgo: "Esfuerzo e inversión dispersos, sin foco ni escala.",
    intervencion:
      "Conectar los proyectos con las prioridades del negocio y definir métricas de impacto.",
    lectura:
      "Qué es: ejecutas, pero sin dirección estratégica. Por qué te salió: Proyectos y Equipos altos, Estrategia débil.",
  },
  ecosistemica_emergente: {
    nombre: "Innovación Ecosistémica Emergente",
    titular:
      "Tu innovación ya opera como sistema conectado al exterior; el foco es escalar y capturar más valor.",
    diagnostico: "La innovación funciona ligada a la estrategia y a actores externos.",
    riesgo: "No capturar todo el valor por falta de escala o gestión del portafolio.",
    intervencion: "Escalar la innovación abierta y fortalecer las alianzas más productivas.",
    lectura:
      "Qué es: tu innovación ya opera como sistema conectado al exterior. Por qué te salió: Colaboración y Estrategia altas, perfil parejo, sin bloqueadores.",
  },
  consolidada: {
    nombre: "Innovación Consolidada",
    titular: "Tienes una base madura y pareja; el siguiente paso es proyectarla hacia afuera.",
    diagnostico: "Sistema de innovación sólido y equilibrado en todas las capacidades.",
    riesgo: "Acomodarte en el nivel actual y no dar el siguiente salto.",
    intervencion: "Abrir la innovación al ecosistema y explorar nuevos modelos de negocio.",
    lectura:
      "Qué es: base madura y pareja en todas las capacidades. Por qué te salió: todas las dimensiones altas y parejas, sin bloqueadores, sin que lo externo sea el eje.",
  },
  desbalanceada: {
    nombre: "Innovación Desbalanceada",
    titular:
      "Tienes fortalezas reales junto a vacíos críticos; el foco es nivelar lo rezagado.",
    diagnostico: "Capacidades muy desiguales: fortalezas reales junto a vacíos críticos.",
    riesgo: "Lo fuerte no rinde del todo porque lo débil lo frena.",
    intervencion:
      "Nivelar las áreas rezagadas para que las fortalezas sostengan al conjunto.",
    lectura:
      "Qué es: tienes capacidades muy desiguales. Por qué te salió: conviven dimensiones altas (≥3,0) con dimensiones muy bajas (<2,0). Innovas bien en {fuertes}; rezagadas: {rezagos}.",
  },
  transicion: {
    nombre: "Innovación en Transición",
    titular:
      "El avance es disparejo; el primer paso es ordenar prioridades en torno a {critica}.",
    diagnostico: "Perfil intermedio, sin una sola historia que lo explique.",
    riesgo: "Avanzar fragmentado, sin una prioridad clara.",
    intervencion:
      "Elegir la dimensión más crítica y ordenar una hoja de ruta por prioridades.",
    lectura:
      "Qué es: avanzas en varias capacidades, sin un patrón dominante. Por qué te salió: puntajes medios o disparejos que no encajan en un patrón.",
  },
};

// Excel v4, Playbook_Acciones!A2:C19.
export const ACCIONES_POR_BANDA: Readonly<Record<ClaveDimension, Record<Banda, string>>> = {
  cultura: {
    Bajo: "Crear espacios seguros para proponer ideas y hacer pequeños experimentos.",
    Medio: "Formalizar dinámicas de innovación y reforzar el liderazgo que la impulsa.",
    Alto: "Conectar el aprendizaje de la innovación con resultados del negocio y abrir la cultura a clientes y aliados (innovación abierta).",
  },
  equipos: {
    Bajo: "Definir quién es responsable de la innovación y con qué roles mínimos.",
    Medio: "Reforzar capacidades y el trabajo entre áreas.",
    Alto: "Dar a los equipos autonomía, objetivos claros y margen para llevar una idea hasta un piloto.",
  },
  proyectos: {
    Bajo: "Armar un primer pipeline de iniciativas y pilotos.",
    Medio: "Ordenar los procesos de validación y medición de iniciativas.",
    Alto: "Escalar el portafolio, gestionar el impacto y reservar espacio para apuestas de mayor plazo.",
  },
  toma_decisiones: {
    Bajo: "Reducir trabas y fijar criterios mínimos para decidir.",
    Medio: "Ordenar la gobernanza y la priorización de iniciativas.",
    Alto: "Agilizar la asignación de recursos y delegar decisiones de inversión con límites claros.",
  },
  colaboracion_externa: {
    Bajo: "Identificar aliados y oportunidades de colaboración externa.",
    Medio: "Activar pilotos y búsqueda de soluciones fuera de la empresa (scouting).",
    Alto: "Sostener la innovación abierta, el scouting de soluciones y la colaboración con startups (venture clienting).",
  },
  estrategia_portafolio: {
    Bajo: "Definir los focos y prioridades de innovación.",
    Medio: "Conectar la innovación con los objetivos y métricas del negocio.",
    Alto: "Gestionar el portafolio por horizontes y usar sus aprendizajes para ajustar la estrategia del negocio.",
  },
};

// Excel v4, Playbook_Intervenciones!A2:D7.
export const QUICK_WINS: Readonly<Record<ClaveDimension, readonly string[]>> = {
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

export function validarPesos(pesos: Readonly<Record<string, number>>): string | null {
  const claves = Object.keys(pesos);
  if (
    claves.length !== ORDEN_DIMENSIONES.length ||
    !ORDEN_DIMENSIONES.every((clave) => claves.includes(clave))
  ) {
    return "Los pesos deben cubrir exactamente las seis dimensiones.";
  }
  const valores = Object.values(pesos);
  if (!valores.every((valor) => Number.isInteger(valor) && valor > 0)) {
    return "Cada peso debe ser un entero positivo en centésimas.";
  }
  if (valores.reduce((a, b) => a + b, 0) !== 100) {
    return "Los pesos deben sumar 1.00.";
  }
  return null;
}

const ERROR_PESOS = validarPesos(PESOS_CENTESIMAS);
if (ERROR_PESOS) {
  throw new Error(`Configuración metodológica inválida: ${ERROR_PESOS}`);
}

// Todas las magnitudes se expresan como fraccion num/den de enteros y se comparan
// contra parametros decimales escalados a milesimas: sin error de coma flotante.
function comparar(num: number, den: number, parametro: number): number {
  return num * 1000 - den * Math.round(parametro * 1000);
}
const menor = (num: number, den: number, p: number) => comparar(num, den, p) < 0;
const mayorOIgual = (num: number, den: number, p: number) => comparar(num, den, p) >= 0;
const menorOIgual = (num: number, den: number, p: number) => comparar(num, den, p) <= 0;

export function validarRespuestas(respuestas: unknown): string | null {
  if (typeof respuestas !== "object" || respuestas === null || Array.isArray(respuestas)) {
    return "El objeto 'respuestas' es requerido.";
  }
  const registro = respuestas as Record<string, unknown>;
  const desconocidas = Object.keys(registro).filter(
    (clave) => !(ORDEN_DIMENSIONES as readonly string[]).includes(clave)
  );
  if (desconocidas.length > 0) {
    return `Dimensión desconocida en 'respuestas': ${desconocidas[0]}`;
  }
  for (const dimension of ORDEN_DIMENSIONES) {
    const valores = registro[dimension];
    if (!Array.isArray(valores)) {
      return `Faltan respuestas para la dimensión: ${dimension}`;
    }
    if (valores.length !== PREGUNTAS_POR_DIMENSION) {
      return `La dimensión ${dimension} requiere exactamente ${PREGUNTAS_POR_DIMENSION} respuestas.`;
    }
    for (let i = 0; i < PREGUNTAS_POR_DIMENSION; i++) {
      const valor = valores[i];
      if (!(i in valores) || !Number.isInteger(valor) || valor < 1 || valor > 4) {
        return `Valor inválido en la dimensión ${dimension}: debe ser un entero entre 1 y 4.`;
      }
    }
  }
  return null;
}

export function bandaDeSuma(suma: number): Banda {
  if (menor(suma, PREGUNTAS_POR_DIMENSION, UMBRALES_BANDA.bajoMenorQue)) return "Bajo";
  if (menor(suma, PREGUNTAS_POR_DIMENSION, UMBRALES_BANDA.medioMenorQue)) return "Medio";
  return "Alto";
}

// Indice = ponderado x 25 = SUMA(peso_centesimas x suma_dimension) / 12.
export function nivelDeNumerador(numeradorIndice: number): NivelMadurez {
  if (menor(numeradorIndice, 12, CORTES_NIVEL.operativa)) return NIVELES[0];
  if (menor(numeradorIndice, 12, CORTES_NIVEL.estructurada)) return NIVELES[1];
  if (menor(numeradorIndice, 12, CORTES_NIVEL.ecosistemica)) return NIVELES[2];
  return NIVELES[3];
}

// ponderado = numeradorIndice / 300
export function calcularSemaforo(numeradorIndice: number): ColorSemaforo {
  if (menor(numeradorIndice, 300, REGLAS_SEMAFORO.rojoPonderadoMenorQue)) return "Rojo";
  if (menor(numeradorIndice, 300, REGLAS_SEMAFORO.verdePonderadoDesde)) return "Amarillo";
  return "Verde";
}

export function detectarPatron(sumas: Readonly<Record<ClaveDimension, number>>): IdPatron {
  const p = PARAMETROS_PATRON;
  const valores = ORDEN_DIMENSIONES.map((clave) => sumas[clave]);
  const minimo = Math.min(...valores);
  const maximo = Math.max(...valores);
  const total = valores.reduce((a, b) => a + b, 0);
  const brecha = maximo - minimo;
  const bloqueadores = valores.filter((s) => menor(s, 3, UMBRAL_BLOQUEADOR)).length;
  const dec = sumas.toma_decisiones;

  if (menor(maximo, 3, p.umbralIncipiente)) return "incipiente";
  if (
    menor(dec, 3, p.umbralBloqueoDecisiones) &&
    menorOIgual(dec - minimo, 3, p.margenBloqueo) &&
    // promedio del resto - decisiones = (total - 6*dec) / 15
    mayorOIgual(total - 6 * dec, 15, p.brechaBloqueo)
  ) {
    return "bloqueada";
  }
  if (
    mayorOIgual(sumas.cultura, 3, p.umbralCulturaAlta) &&
    mayorOIgual(sumas.estrategia_portafolio, 3, p.umbralEstrategiaAlta) &&
    menor(sumas.proyectos, 3, p.umbralProyectosBajos) &&
    mayorOIgual(brecha, 3, p.brechaDiscursiva)
  ) {
    return "discursiva";
  }
  if (
    mayorOIgual(sumas.proyectos, 3, p.umbralProyectosAltos) &&
    mayorOIgual(sumas.equipos, 3, p.umbralEquiposAltos) &&
    menor(sumas.estrategia_portafolio, 3, p.umbralEstrategiaBaja)
  ) {
    return "operativa";
  }
  if (
    mayorOIgual(sumas.colaboracion_externa, 3, p.umbralColaboracionAlta) &&
    mayorOIgual(sumas.estrategia_portafolio, 3, p.umbralEstrategiaEco) &&
    menorOIgual(brecha, 3, p.brechaEcosistema) &&
    bloqueadores === 0
  ) {
    return "ecosistemica_emergente";
  }
  if (
    mayorOIgual(total, 18, p.consolidadaMedia) &&
    menorOIgual(brecha, 3, p.consolidadaBrecha) &&
    bloqueadores === 0
  ) {
    return "consolidada";
  }
  const fuertes = valores.filter((s) => mayorOIgual(s, 3, p.desbalanceFuerte)).length;
  const debiles = valores.filter((s) => menor(s, 3, p.desbalanceDebil)).length;
  if (fuertes >= p.desbalanceMin && debiles >= p.desbalanceMin) return "desbalanceada";
  return "transicion";
}

export function unirNombres(claves: readonly ClaveDimension[]): string {
  const nombres = claves.map((clave) => NOMBRES_DIMENSION[clave]);
  if (nombres.length <= 1) return nombres[0] ?? "";
  return `${nombres.slice(0, -1).join(", ")} y ${nombres[nombres.length - 1]}`;
}

function construirPatron(
  id: IdPatron,
  sumas: Readonly<Record<ClaveDimension, number>>,
  principal: ClaveDimension
): PatronDiagnostico {
  const narrativa = NARRATIVAS_PATRON[id];
  let lectura = narrativa.lectura;
  if (id === "desbalanceada") {
    const fuertes = ORDEN_DIMENSIONES.filter((clave) =>
      mayorOIgual(sumas[clave], 3, PARAMETROS_PATRON.desbalanceFuerte)
    );
    const rezagos = ORDEN_DIMENSIONES.filter((clave) =>
      menor(sumas[clave], 3, PARAMETROS_PATRON.desbalanceDebil)
    );
    lectura = lectura
      .replace("{fuertes}", unirNombres(fuertes))
      .replace("{rezagos}", unirNombres(rezagos));
  }
  return {
    id,
    ...narrativa,
    titular: narrativa.titular.replace("{critica}", NOMBRES_DIMENSION[principal]),
    lectura,
  };
}

function porDimension<T>(fn: (clave: ClaveDimension) => T): Record<ClaveDimension, T> {
  return Object.fromEntries(ORDEN_DIMENSIONES.map((clave) => [clave, fn(clave)])) as Record<
    ClaveDimension,
    T
  >;
}

export function calcularDiagnostico(respuestas: RespuestasDiagnostico): ResultadoDiagnostico {
  const error = validarRespuestas(respuestas);
  if (error) {
    throw new Error(error);
  }

  const sumas = porDimension((clave) => respuestas[clave].reduce((a, b) => a + b, 0));
  const posicion = (clave: ClaveDimension) => ORDEN_DIMENSIONES.indexOf(clave);
  const ascendente = [...ORDEN_DIMENSIONES].sort(
    (a, b) => sumas[a] - sumas[b] || posicion(a) - posicion(b)
  );

  const numeradorIndice = ORDEN_DIMENSIONES.reduce(
    (acc, clave) => acc + PESOS_CENTESIMAS[clave] * sumas[clave],
    0
  );
  const minimo = sumas[ascendente[0]];
  const maximo = sumas[ascendente[ascendente.length - 1]];
  const bloqueadores = ORDEN_DIMENSIONES.filter((clave) =>
    menor(sumas[clave], 3, UMBRAL_BLOQUEADOR)
  );

  const bandas = porDimension((clave) => bandaDeSuma(sumas[clave]));

  // Regla de empates adoptada en v4: todas las empatadas son criticas;
  // la principal es la primera en el orden canonico (equivale al MATCH del Excel).
  const dimensionesCriticas = ORDEN_DIMENSIONES.filter((clave) => sumas[clave] === minimo);
  const dimensionPrincipal = dimensionesCriticas[0];

  // Las dos mas bajas, ampliadas con cualquier dimension empatada con la segunda.
  const oportunidades = ascendente.filter(
    (clave, indice) => indice < 2 || sumas[clave] === sumas[ascendente[1]]
  );

  // Una dimension no puede ser fortaleza y oportunidad a la vez: prevalece la oportunidad.
  const esOportunidad = (clave: ClaveDimension) => oportunidades.includes(clave);
  const fortalezasAltas = [...ORDEN_DIMENSIONES]
    .filter((clave) => mayorOIgual(sumas[clave], 3, UMBRAL_FORTALEZA) && !esOportunidad(clave))
    .sort((a, b) => sumas[b] - sumas[a] || posicion(a) - posicion(b));
  let fortalezas: Fortalezas;
  if (fortalezasAltas.length > 0) {
    fortalezas = { tipo: "consolidada", dimensiones: fortalezasAltas };
  } else if (
    maximo > minimo &&
    !ORDEN_DIMENSIONES.some((clave) => mayorOIgual(sumas[clave], 3, UMBRAL_FORTALEZA)) &&
    ORDEN_DIMENSIONES.some((clave) => sumas[clave] === maximo && !esOportunidad(clave))
  ) {
    fortalezas = {
      tipo: "relativa",
      dimensiones: ORDEN_DIMENSIONES.filter(
        (clave) => sumas[clave] === maximo && !esOportunidad(clave)
      ),
    };
  } else {
    fortalezas = { tipo: "ninguna", dimensiones: [] };
  }

  const inmediatas: AccionRuta[] = dimensionesCriticas.map((dimension) => ({
    dimension,
    accion: QUICK_WINS[dimension][0],
  }));
  const cortoPlazo: AccionRuta[] = [
    { dimension: dimensionPrincipal, accion: QUICK_WINS[dimensionPrincipal][1] },
    { dimension: dimensionPrincipal, accion: QUICK_WINS[dimensionPrincipal][2] },
  ];
  const segunda = oportunidades.find((clave) => clave !== dimensionPrincipal);
  if (segunda) {
    const yaInmediata = dimensionesCriticas.includes(segunda);
    cortoPlazo.push({ dimension: segunda, accion: QUICK_WINS[segunda][yaInmediata ? 1 : 0] });
  }
  const capacidades: CapacidadRuta[] = oportunidades.map((dimension) => ({
    dimension,
    banda: bandas[dimension],
    accion: ACCIONES_POR_BANDA[dimension][bandas[dimension]],
  }));

  const idPatron = detectarPatron(sumas);
  const semaforo: Semaforo = { metodo: "excel_v4", color: calcularSemaforo(numeradorIndice) };

  return {
    versionMetodologia: VERSION_METODOLOGIA,
    puntajesDimension: porDimension((clave) => sumas[clave] / PREGUNTAS_POR_DIMENSION),
    bandasDimension: bandas,
    accionesDimension: porDimension((clave) => ACCIONES_POR_BANDA[clave][bandas[clave]]),
    ponderado: numeradorIndice / 300,
    indice: numeradorIndice / 12,
    nivel: nivelDeNumerador(numeradorIndice),
    patron: construirPatron(idPatron, sumas, dimensionPrincipal),
    brecha: (maximo - minimo) / PREGUNTAS_POR_DIMENSION,
    bloqueadores,
    dimensionesCriticas,
    dimensionPrincipal,
    fortalezas,
    oportunidades,
    quickWins: [...QUICK_WINS[dimensionPrincipal]],
    hojaDeRuta: { inmediatas, cortoPlazo, capacidades },
    semaforo,
  };
}

export function esObjetoValido(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === "object" && valor !== null && !Array.isArray(valor);
}

export function esTextoValido(valor: unknown, min: number, max: number): valor is string {
  return (
    typeof valor === "string" &&
    valor.trim().length >= min &&
    valor.trim().length <= max
  );
}

export function validarPayload(
  perfil: unknown,
  empresa: unknown,
  respuestas: unknown
): string | null {
  if (!esObjetoValido(perfil)) {
    return "El objeto 'perfil' es requerido.";
  }
  if (!esObjetoValido(empresa)) {
    return "El objeto 'empresa' es requerido.";
  }
  if (!esObjetoValido(respuestas)) {
    return "El objeto 'respuestas' es requerido.";
  }

  if (!esTextoValido(perfil.nombre, 2, 50)) {
    return "El campo 'perfil.nombre' debe tener entre 2 y 50 caracteres.";
  }
  if (!NOMBRE_REGEX.test((perfil.nombre as string).trim())) {
    return "El campo 'perfil.nombre' solo admite letras y espacios.";
  }
  if (pareceTextoAleatorio((perfil.nombre as string).trim())) {
    return "El campo 'perfil.nombre' no parece un nombre válido.";
  }
  if (
    typeof perfil.email !== "string" ||
    !EMAIL_REGEX.test(perfil.email.trim())
  ) {
    return "El campo 'perfil.email' debe ser un correo válido.";
  }
  if (!esTextoValido(perfil.cargo, 1, 100)) {
    return "El campo 'perfil.cargo' es requerido.";
  }
  const esOtroCargo = (perfil.cargo as string).trim() === "Otro";
  if (esOtroCargo) {
    if (!esTextoValido(perfil.cargo_otro, 1, 50)) {
      return (
        "El campo 'perfil.cargo_otro' es requerido cuando el cargo es " +
        "'Otro'."
      );
    }
    if (pareceTextoAleatorio((perfil.cargo_otro as string).trim())) {
      return "El campo 'perfil.cargo_otro' no parece un cargo válido.";
    }
  }
  if (perfil.telefono) {
    if (!TELEFONO_REGEX.test(perfil.telefono as string)) {
      return "El teléfono debe contener entre 6 y 12 dígitos numéricos.";
    }
    if (
      !perfil.codigoPais ||
      !CODIGO_PAIS_REGEX.test(perfil.codigoPais as string)
    ) {
      return "Selecciona un código de país válido para el teléfono.";
    }
  }

  if (!esTextoValido(empresa.nombre, 2, 100)) {
    return "El campo 'empresa.nombre' debe tener entre 2 y 100 caracteres.";
  }
  if (pareceTextoAleatorio((empresa.nombre as string).trim())) {
    return "El campo 'empresa.nombre' no parece un nombre de empresa válido.";
  }
  if (!esTextoValido(empresa.sector, 1, 100)) {
    return "El campo 'empresa.sector' es requerido.";
  }
  const esOtroSector = (empresa.sector as string).trim() === "Otro";
  if (esOtroSector) {
    if (!esTextoValido(empresa.sector_otro, 1, 30)) {
      return (
        "El campo 'empresa.sector_otro' es requerido cuando el sector es " +
        "'Otro'."
      );
    }
    if (pareceTextoAleatorio((empresa.sector_otro as string).trim())) {
      return "El campo 'empresa.sector_otro' no parece un sector válido.";
    }
  }
  const focos = empresa.focos;
  if (!Array.isArray(focos) || focos.length < 1 || focos.length > 3) {
    return "El campo 'empresa.focos' debe ser un array de 1 a 3 elementos.";
  }
  if (!focos.every((foco) => esTextoValido(foco, 1, 100))) {
    return "Cada elemento de 'empresa.focos' debe ser un texto válido.";
  }

  return validarRespuestas(respuestas);
}

const CAMPOS_PERFIL = ["nombre", "email", "pais", "codigoPais", "telefono", "cargo", "cargo_otro"] as const;
const CAMPOS_EMPRESA = ["nombre", "sector", "sector_otro", "focos"] as const;

function seleccionarCampos(
  origen: Record<string, unknown>,
  campos: readonly string[]
): Record<string, unknown> {
  const destino: Record<string, unknown> = {};
  for (const campo of campos) {
    if (origen[campo] !== undefined) {
      destino[campo] = origen[campo];
    }
  }
  return destino;
}

// Solo se persisten los campos que el formulario declara; cualquier clave extra se descarta.
export function sanearPerfil(perfil: Record<string, unknown>): Record<string, unknown> {
  return seleccionarCampos(perfil, CAMPOS_PERFIL);
}

export function sanearEmpresa(empresa: Record<string, unknown>): Record<string, unknown> {
  return seleccionarCampos(empresa, CAMPOS_EMPRESA);
}
