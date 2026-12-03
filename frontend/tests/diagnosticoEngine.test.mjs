import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ORDEN_DIMENSIONES,
  PESOS_CENTESIMAS,
  calcularDiagnostico,
  calcularSemaforo,
  detectarPatron,
  nivelDeNumerador,
  sanearEmpresa,
  sanearPerfil,
  validarPayload,
  validarPesos,
  validarRespuestas,
} from "../src/lib/server/diagnosticoEngine.ts";
import { formatearIndice } from "../src/lib/registrosDiagnostico.ts";

const K = ORDEN_DIMENSIONES;
const W = K.map((k) => PESOS_CENTESIMAS[k]);
const TRIPLETA = {
  3: [1, 1, 1], 4: [2, 1, 1], 5: [2, 2, 1], 6: [2, 2, 2], 7: [3, 2, 2],
  8: [3, 3, 2], 9: [3, 3, 3], 10: [4, 3, 3], 11: [4, 4, 3], 12: [4, 4, 4],
};

const respuestasDeSumas = (sumas) =>
  Object.fromEntries(K.map((k, i) => [k, [...TRIPLETA[sumas[i]]]]));
const sumasDePuntajes = (puntajes) => puntajes.map((p) => Math.round(p * 3));
const mapaSumas = (sumas) => Object.fromEntries(K.map((k, i) => [k, sumas[i]]));
// Sumas decimales para perfiles no alcanzables con respuestas (casos de PRUEBAS_LOGICA).
const mapaDecimal = (puntajes) =>
  Object.fromEntries(K.map((k, i) => [k, Number((puntajes[i] * 3).toFixed(6))]));

const ID_NOMBRE = {
  incipiente: "Innovación Incipiente",
  bloqueada: "Innovación Bloqueada",
  discursiva: "Innovación Discursiva",
  operativa: "Innovación Operativa",
  ecosistemica_emergente: "Innovación Ecosistémica Emergente",
  consolidada: "Innovación Consolidada",
  desbalanceada: "Innovación Desbalanceada",
  transicion: "Innovación en Transición",
};

// Oraculo independiente: formulas del Excel v4 reescritas en enteros (sumas 3..12).
function oraculo(s) {
  const N = s.reduce((a, v, i) => a + W[i] * v, 0);
  const mn = Math.min(...s);
  const mx = Math.max(...s);
  const total = s.reduce((a, b) => a + b, 0);
  const brecha3 = mx - mn;
  const bloq = s.filter((v) => v < 6).length;
  const [c, e, p, d, col, est] = s;
  let patron;
  if (mx < 6) patron = "incipiente";
  else if (d * 10 < 75 && d - mn <= 1.5 && total - 6 * d >= 12) patron = "bloqueada";
  else if (c * 10 >= 96 && est * 10 >= 96 && p * 10 < 84 && brecha3 >= 3) patron = "discursiva";
  else if (p >= 9 && e >= 9 && est * 10 < 84) patron = "operativa";
  else if (col * 10 >= 102 && est * 10 >= 96 && brecha3 * 10 <= 18 && bloq === 0) patron = "ecosistemica_emergente";
  else if (total >= 54 && brecha3 <= 3 && bloq === 0) patron = "consolidada";
  else if (s.some((v) => v >= 9) && s.some((v) => v < 6)) patron = "desbalanceada";
  else patron = "transicion";
  const nivel = N < 540 ? "reactiva" : N < 780 ? "operativa" : N < 1020 ? "estructurada" : "ecosistemica";
  const criticas = K.filter((_, i) => s[i] === mn);
  // Semaforo Excel v4: ponderado (N/300) < 2 rojo, < 3 amarillo, si no verde.
  const semaforo = N < 600 ? "Rojo" : N < 900 ? "Amarillo" : "Verde";
  return { N, patron, nivel, criticas, bloq, brecha3, semaforo };
}

function* todosLosPerfiles() {
  const s = [3, 3, 3, 3, 3, 3];
  function* rec(i) {
    if (i === 6) {
      yield s;
      return;
    }
    for (let v = 3; v <= 12; v++) {
      s[i] = v;
      yield* rec(i + 1);
    }
  }
  yield* rec(0);
}

test("PRUEBAS_LOGICA: 12 casos de la hoja del Excel v4", () => {
  const casos = [
    ["Decisiones críticas", [3, 2.67, 2.33, 1, 3.33, 2.33], "bloqueada"],
    ["Otra debilidad mayor", [2.6, 1, 3, 2.3, 3, 2.8], "desbalanceada"],
    ["Discursiva", [3.7, 3, 2, 2.6, 3, 3.6], "discursiva"],
    ["Operativa", [2.5, 3.5, 3.5, 3.2, 2.8, 2.4], "operativa"],
    ["Ecosistémica consistente", [3.5, 3.4, 3.5, 3.5, 3.7, 3.6], "ecosistemica_emergente"],
    ["Transición mixta", [2.33, 2.33, 3.33, 2.67, 3, 3.67], "transicion"],
    ["No clasificar ecosistema débil", [1.1, 1.2, 1.3, 2.2, 3.8, 3.4], "desbalanceada"],
    ["Incipiente (sin sistema)", [1.5, 1.5, 1.5, 1.5, 1.5, 1.5], "incipiente"],
    ["Incipiente (nivel muy bajo)", [1.67, 1.67, 1.67, 1.67, 1.67, 1.67], "incipiente"],
    ["Falso bloqueo", [2, 1.67, 2, 2, 2, 1.67], "transicion"],
    ["Consolidada", [3.33, 3, 3.33, 3, 3, 3.33], "consolidada"],
    ["Desbalanceada", [1.67, 1.67, 3.33, 3, 3.5, 2.33], "desbalanceada"],
  ];
  for (const [nombre, puntajes, esperado] of casos) {
    assert.equal(detectarPatron(mapaDecimal(puntajes)), esperado, nombre);
  }
});

test("10 casos de referencia regenerados con el oráculo exacto", () => {
  const casos = [
    ["Caso A", [3.33, 3.67, 3.67, 3, 3, 1.67], 74.5, "estructurada", "operativa", ["estrategia_portafolio"]],
    ["Caso B", [3, 3, 3, 2, 3.33, 2.67], 69.67, "estructurada", "bloqueada", ["toma_decisiones"]],
    ["Caso C", [2, 3.33, 3, 3.33, 2.67, 2.67], 71.17, "estructurada", "operativa", ["cultura"]],
    ["Caso D", [2.33, 2.33, 3.33, 2.67, 3, 3.67], 74.67, "estructurada", "transicion", ["cultura", "equipos"]],
    ["Caso E", [4, 4, 4, 3.67, 1.33, 1], 74, "estructurada", "operativa", ["estrategia_portafolio"]],
    ["Caso F", [2, 1.67, 2, 2, 2, 1.67], 47.17, "operativa", "transicion", ["equipos", "estrategia_portafolio"]],
    ["Incipiente", [1.67, 1.67, 1.67, 1.67, 1.67, 1.67], 41.67, "reactiva", "incipiente", [...K]],
    ["Bloqueo real", [3, 3, 3, 1, 3, 3], 66, "estructurada", "bloqueada", ["toma_decisiones"]],
    ["Consolidada", [3.33, 3, 3.33, 3, 3, 3.33], 79.83, "estructurada", "consolidada", ["equipos", "toma_decisiones", "colaboracion_externa"]],
    ["Desbalanceada", [1.67, 1.67, 3.33, 3, 3.33, 2.33], 65.5, "estructurada", "desbalanceada", ["cultura", "equipos"]],
  ];
  for (const [nombre, puntajes, indice, nivel, patron, criticas] of casos) {
    const r = calcularDiagnostico(respuestasDeSumas(sumasDePuntajes(puntajes)));
    assert.equal(Number(r.indice.toFixed(2)), indice, nombre);
    assert.equal(r.nivel.id, nivel, nombre);
    assert.equal(r.patron.id, patron, nombre);
    assert.equal(r.patron.nombre, ID_NOMBRE[patron], nombre);
    assert.deepEqual(r.dimensionesCriticas, criticas, nombre);
    assert.equal(r.dimensionPrincipal, criticas[0], nombre);
  }
});

test("10 registros anonimizados: puntajes por dimensión reproducen el Excel", () => {
  const registros = [
    [[3.33, 3.67, 3, 3, 3, 1.67], 70.83, "estructurada", "operativa", "estrategia_portafolio"],
    [[3, 3, 3.33, 2, 3.33, 2.67], 71.5, "estructurada", "bloqueada", "toma_decisiones"],
    [[2, 3.33, 3, 3.33, 2.67, 2.67], 71.17, "estructurada", "operativa", "cultura"],
    [[2.33, 2.33, 2.33, 2.67, 3, 3.67], 69.17, "estructurada", "transicion", "cultura"],
    [[4, 4, 4, 3.67, 1.33, 1], 74, "estructurada", "operativa", "estrategia_portafolio"],
    [[2, 1.67, 2.33, 2, 2, 1.67], 49, "operativa", "transicion", "equipos"],
    [[2, 1.67, 2.33, 1.67, 1, 2.67], 50, "operativa", "transicion", "colaboracion_externa"],
    [[1.67, 2.67, 2, 3, 2.67, 2.33], 59.17, "operativa", "desbalanceada", "cultura"],
    [[2, 3.67, 3.33, 3, 3.33, 3.67], 80, "estructurada", "transicion", "cultura"],
    [[2.67, 3, 3, 4, 4, 4], 86.83, "ecosistemica", "transicion", "cultura"],
  ];
  registros.forEach(([puntajes, indice, nivel, patron, principal], i) => {
    const r = calcularDiagnostico(respuestasDeSumas(sumasDePuntajes(puntajes)));
    const etiqueta = `registro ${i + 1}`;
    assert.equal(Number(r.indice.toFixed(2)), indice, etiqueta);
    assert.equal(r.nivel.id, nivel, etiqueta);
    assert.equal(r.patron.id, patron, etiqueta);
    assert.equal(r.dimensionPrincipal, principal, etiqueta);
  });
});

test("todo 1: índice 25, Reactiva, Incipiente, seis críticas, sin fortalezas", () => {
  const r = calcularDiagnostico(respuestasDeSumas([3, 3, 3, 3, 3, 3]));
  assert.equal(r.indice, 25);
  assert.equal(r.ponderado, 1);
  assert.equal(r.nivel.id, "reactiva");
  assert.equal(r.patron.id, "incipiente");
  assert.deepEqual(r.dimensionesCriticas, [...K]);
  assert.equal(r.dimensionPrincipal, "cultura");
  assert.equal(r.fortalezas.tipo, "ninguna");
  assert.equal(r.bloqueadores.length, 6);
  assert.ok(Object.values(r.bandasDimension).every((b) => b === "Bajo"));
  assert.equal(r.hojaDeRuta.inmediatas.length, 6);
  assert.deepEqual(r.semaforo, { metodo: "excel_v4", color: "Rojo" });
});

test("todo 4: índice 100, Ecosistémica, Ecosistémica Emergente, semáforo Verde", () => {
  const r = calcularDiagnostico(respuestasDeSumas([12, 12, 12, 12, 12, 12]));
  assert.equal(r.indice, 100);
  assert.equal(r.ponderado, 4);
  assert.equal(r.nivel.id, "ecosistemica");
  assert.equal(r.patron.id, "ecosistemica_emergente");
  assert.equal(r.semaforo.color, "Verde");
  // Perfil plano: las seis empatan como criticas/oportunidades, por eso no se listan como fortalezas.
  assert.equal(r.fortalezas.tipo, "ninguna");
  assert.equal(r.brecha, 0);
  assert.ok(Object.values(r.bandasDimension).every((b) => b === "Alto"));
});

test("los 8 patrones son alcanzables con respuestas válidas", () => {
  const perfiles = {
    incipiente: [5, 5, 5, 5, 5, 5],
    bloqueada: [9, 9, 9, 3, 9, 9],
    discursiva: [10, 9, 6, 9, 9, 10],
    operativa: [9, 9, 9, 9, 9, 6],
    ecosistemica_emergente: [10, 10, 10, 10, 11, 10],
    consolidada: [9, 9, 10, 9, 9, 10],
    desbalanceada: [3, 9, 9, 9, 9, 9],
    transicion: [7, 7, 7, 7, 7, 7],
  };
  for (const [id, sumas] of Object.entries(perfiles)) {
    const r = calcularDiagnostico(respuestasDeSumas(sumas));
    assert.equal(r.patron.id, id, id);
    assert.equal(r.patron.id, oraculo(sumas).patron, id);
    for (const campo of ["nombre", "titular", "lectura", "diagnostico", "riesgo", "intervencion"]) {
      assert.ok(r.patron[campo].length > 0, `${id}.${campo}`);
    }
  }
  const desb = calcularDiagnostico(respuestasDeSumas([3, 9, 9, 9, 9, 9]));
  assert.doesNotMatch(desb.patron.lectura, /\{fuertes\}|\{rezagos\}/);
  assert.match(desb.patron.lectura, /Cultura/);
});

test("cortes de nivel 45 / 65 / 85 en valores exactos y adyacentes", () => {
  // Todos los pesos son pares: N siempre es par y el valor alcanzable anterior al corte es N-2.
  assert.equal(nivelDeNumerador(539).id, "reactiva");
  assert.equal(nivelDeNumerador(779).id, "operativa");
  assert.equal(nivelDeNumerador(1019).id, "estructurada");
  const casos = [
    [538, "reactiva"], [540, "operativa"],
    [778, "operativa"], [780, "estructurada"],
    [1018, "estructurada"], [1020, "ecosistemica"],
  ];
  for (const [N, nivel] of casos) {
    assert.equal(nivelDeNumerador(N).id, nivel, `N=${N}`);
  }
  const encontrados = new Set();
  for (const s of todosLosPerfiles()) {
    const N = oraculo(s).N;
    if (casos.some(([n]) => n === N) && !encontrados.has(N)) {
      encontrados.add(N);
      const r = calcularDiagnostico(respuestasDeSumas(s));
      assert.equal(r.indice, N / 12);
      assert.equal(r.nivel.id, oraculo(s).nivel, `N=${N}`);
    }
    if (encontrados.size === casos.length) break;
  }
  assert.equal(encontrados.size, casos.length, "cada corte es alcanzable con respuestas");
});

test("el índice mostrado con 1 decimal nunca cruza un corte de nivel", () => {
  const nivelPorTexto = (x) => (x < 45 ? "reactiva" : x < 65 ? "operativa" : x < 85 ? "estructurada" : "ecosistemica");
  for (let N = 300; N <= 1200; N++) {
    const mostrado = Number(formatearIndice(N / 12));
    assert.equal(nivelPorTexto(mostrado), nivelDeNumerador(N).id, `N=${N}`);
  }
});

test("brecha exactamente 1.0 y 0.6", () => {
  // Discursiva exige brecha >= 1.0: con brecha 1.0 exacta (suma 3) aplica.
  assert.equal(detectarPatron(mapaSumas([10, 9, 7, 9, 9, 10])), "discursiva");
  // Consolidada exige brecha <= 1.0: 1.0 exacta aplica, 1.33 no.
  assert.equal(detectarPatron(mapaSumas([12, 9, 9, 9, 9, 12])), "consolidada");
  assert.equal(detectarPatron(mapaSumas([12, 10, 10, 10, 8, 10])), "transicion");
  // Ecosistemica exige brecha <= 0.6. Con respuestas las brechas son multiplos de 1/3:
  // 0.333 aplica y 0.667 no. 0.6 exacta no es alcanzable ni representable en binario.
  assert.equal(detectarPatron(mapaDecimal([3.45, 3.45, 3.45, 3.45, 4.0, 3.45])), "ecosistemica_emergente");
  assert.notEqual(detectarPatron(mapaDecimal([3.35, 3.4, 3.4, 3.4, 4.0, 3.4])), "ecosistemica_emergente");
  assert.notEqual(detectarPatron(mapaSumas([10, 10, 10, 10, 12, 10])), "ecosistemica_emergente");
  assert.equal(detectarPatron(mapaSumas([11, 11, 11, 11, 12, 11])), "ecosistemica_emergente");
});

test("diferencia de bloqueo exactamente 0.8", () => {
  // Decisiones 2.0 y resto con promedio 2.8: diferencia 0.8 exacta -> Bloqueada.
  assert.equal(detectarPatron(mapaSumas([9, 9, 8, 6, 8, 8])), "bloqueada");
  // Resto con promedio 2.733: diferencia 0.733 -> no Bloqueada.
  assert.notEqual(detectarPatron(mapaSumas([9, 8, 8, 6, 8, 8])), "bloqueada");
  const r = calcularDiagnostico(respuestasDeSumas([9, 9, 8, 6, 8, 8]));
  assert.equal(r.patron.id, "bloqueada");
});

test("estrategia en 3.2 y 3.4", () => {
  const base = [3.4, 3.4, 3.4, 3.4, 3.4];
  const conEstrategia = (e) => mapaDecimal([...base.slice(0, 5), e]);
  assert.equal(detectarPatron(conEstrategia(3.2)), "ecosistemica_emergente");
  assert.equal(detectarPatron(conEstrategia(3.4)), "ecosistemica_emergente");
  assert.notEqual(detectarPatron(conEstrategia(3.19)), "ecosistemica_emergente");
  assert.equal(detectarPatron(mapaDecimal([3.2, 3, 2, 2.6, 3, 3.2])), "discursiva");
  assert.notEqual(detectarPatron(mapaDecimal([3.2, 3, 2, 2.6, 3, 3.19])), "discursiva");
  assert.equal(detectarPatron(mapaDecimal([3.4, 3.4, 3.4, 3.4, 3.4, 3.2])), "ecosistemica_emergente");
});

test("empates de 2 y de 3 dimensiones en el mínimo", () => {
  const dos = calcularDiagnostico(respuestasDeSumas([9, 6, 9, 9, 6, 9]));
  assert.deepEqual(dos.dimensionesCriticas, ["equipos", "colaboracion_externa"]);
  assert.equal(dos.dimensionPrincipal, "equipos");
  assert.deepEqual(dos.hojaDeRuta.inmediatas.map((a) => a.dimension), ["equipos", "colaboracion_externa"]);
  assert.deepEqual(dos.oportunidades, ["equipos", "colaboracion_externa"]);

  const tres = calcularDiagnostico(respuestasDeSumas([9, 6, 6, 9, 9, 6]));
  assert.deepEqual(tres.dimensionesCriticas, ["equipos", "proyectos", "estrategia_portafolio"]);
  assert.equal(tres.dimensionPrincipal, "equipos");
  assert.deepEqual(tres.oportunidades, ["equipos", "proyectos", "estrategia_portafolio"]);
  const corto = tres.hojaDeRuta.cortoPlazo;
  assert.equal(corto.length, 3);
  assert.equal(corto[2].dimension, "proyectos");
});

test("fortalezas: piso 3.0 y alternativa relativa", () => {
  const relativa = calcularDiagnostico(respuestasDeSumas([8, 7, 8, 6, 6, 6]));
  assert.equal(relativa.fortalezas.tipo, "relativa");
  assert.deepEqual(relativa.fortalezas.dimensiones, ["cultura", "proyectos"]);
  const consolidada = calcularDiagnostico(respuestasDeSumas([9, 12, 8, 6, 10, 6]));
  assert.equal(consolidada.fortalezas.tipo, "consolidada");
  assert.deepEqual(consolidada.fortalezas.dimensiones, ["equipos", "colaboracion_externa", "cultura"]);
});

test("semáforo Excel v4 en los umbrales de ponderado 2.0 y 3.0", () => {
  assert.equal(calcularSemaforo(598), "Rojo");
  assert.equal(calcularSemaforo(600), "Amarillo");
  assert.equal(calcularSemaforo(898), "Amarillo");
  assert.equal(calcularSemaforo(900), "Verde");
  const ponderado2 = calcularDiagnostico(respuestasDeSumas([6, 6, 6, 6, 6, 6]));
  assert.equal(ponderado2.ponderado, 2);
  assert.equal(ponderado2.semaforo.color, "Amarillo");
  const ponderado3 = calcularDiagnostico(respuestasDeSumas([9, 9, 9, 9, 9, 9]));
  assert.equal(ponderado3.semaforo.color, "Verde");
});

test("fortalezas y oportunidades nunca se solapan; perfil con estrategia baja", () => {
  const r = calcularDiagnostico(respuestasDeSumas([12, 12, 12, 12, 9, 9]));
  assert.deepEqual(r.oportunidades, ["colaboracion_externa", "estrategia_portafolio"]);
  assert.equal(r.fortalezas.tipo, "consolidada");
  assert.deepEqual(r.fortalezas.dimensiones, ["cultura", "equipos", "proyectos", "toma_decisiones"]);
});

test("bandas por dimensión en los umbrales 2.0 y 3.0", () => {
  const r = calcularDiagnostico(respuestasDeSumas([5, 6, 8, 9, 12, 3]));
  assert.deepEqual(
    K.map((k) => r.bandasDimension[k]),
    ["Bajo", "Medio", "Medio", "Alto", "Alto", "Bajo"]
  );
  assert.deepEqual(r.bloqueadores, ["cultura", "estrategia_portafolio"]);
});

test("validación: respuestas faltantes, huecos, 0, 5, decimales y campos extra", () => {
  const base = respuestasDeSumas([6, 6, 6, 6, 6, 6]);
  const hueco = [];
  hueco[2] = 4;
  const invalidas = {
    dimensionFaltante: (() => { const r = { ...base }; delete r.cultura; return r; })(),
    dosRespuestas: { ...base, cultura: [1, 2] },
    cuatroRespuestas: { ...base, cultura: [1, 2, 3, 4] },
    cero: { ...base, cultura: [0, 2, 3] },
    cinco: { ...base, cultura: [5, 2, 3] },
    decimal: { ...base, cultura: [2.5, 2, 3] },
    texto: { ...base, cultura: ["3", 2, 3] },
    nulo: { ...base, cultura: [null, 2, 3] },
    hueco: { ...base, cultura: hueco },
    huecoMedio: { ...base, cultura: [1, , 3] },
    claveExtra: { ...base, obstaculo: [4, 4, 4] },
    noArreglo: { ...base, cultura: "1,2,3" },
    arreglo: [],
    nulo2: null,
  };
  for (const [nombre, respuestas] of Object.entries(invalidas)) {
    assert.ok(validarRespuestas(respuestas), nombre);
    assert.throws(() => calcularDiagnostico(respuestas), undefined, nombre);
  }
  assert.equal(validarRespuestas(base), null);

  const perfil = { nombre: "Persona Prueba", email: "prueba@ejemplo.com", pais: "Chile", codigoPais: "+56", telefono: "912345678", cargo: "Gerente" };
  const empresa = { nombre: "Empresa Sintetica", sector: "Retail", focos: ["Producto"] };
  assert.equal(validarPayload(perfil, empresa, base), null);
  assert.ok(validarPayload(perfil, empresa, invalidas.claveExtra));
  assert.deepEqual(Object.keys(sanearPerfil({ ...perfil, rol: "admin", __proto__x: 1 })).sort(), Object.keys(perfil).sort());
  assert.ok(!("admin" in sanearEmpresa({ ...empresa, admin: true })));
});

test("pesos incorrectos se rechazan", () => {
  const correctos = { ...PESOS_CENTESIMAS };
  assert.equal(validarPesos(correctos), null);
  assert.ok(validarPesos({ ...correctos, cultura: 15 }));
  assert.ok(validarPesos({ ...correctos, cultura: 0.14 }));
  assert.ok(validarPesos({ ...correctos, cultura: 0, equipos: 26 }));
  const sinUna = { ...correctos };
  delete sinUna.cultura;
  assert.ok(validarPesos(sinUna));
  assert.ok(validarPesos({ ...correctos, extra: 0 }));
  assert.equal(W.reduce((a, b) => a + b, 0), 100);
});

test("exhaustivo: 10^6 perfiles de dimensión contra el oráculo exacto", () => {
  let total = 0;
  const conteoSemaforo = { Rojo: 0, Amarillo: 0, Verde: 0 };
  for (const s of todosLosPerfiles()) {
    total++;
    const o = oraculo(s);
    const r = calcularDiagnostico(respuestasDeSumas(s));
    if (
      r.patron.id !== o.patron ||
      r.nivel.id !== o.nivel ||
      r.indice !== o.N / 12 ||
      r.ponderado !== o.N / 300 ||
      r.semaforo.color !== o.semaforo ||
      r.dimensionesCriticas.length !== o.criticas.length ||
      r.dimensionPrincipal !== o.criticas[0] ||
      r.bloqueadores.length !== o.bloq
    ) {
      assert.fail(`perfil ${s.join("/")}: motor ${r.patron.id}/${r.nivel.id}/${r.semaforo.color}, oráculo ${o.patron}/${o.nivel}/${o.semaforo}`);
    }
    if (r.fortalezas.dimensiones.some((d) => r.oportunidades.includes(d))) {
      assert.fail(`perfil ${s.join("/")}: fortaleza y oportunidad a la vez`);
    }
    const acciones = [...r.hojaDeRuta.inmediatas, ...r.hojaDeRuta.cortoPlazo].map((a) => a.accion);
    if (new Set(acciones).size !== acciones.length) {
      assert.fail(`perfil ${s.join("/")}: acciones duplicadas`);
    }
    if (!r.dimensionesCriticas.every((d) => r.hojaDeRuta.inmediatas.some((a) => a.dimension === d))) {
      assert.fail(`perfil ${s.join("/")}: critica sin accion inmediata`);
    }
    conteoSemaforo[r.semaforo.color]++;
  }
  assert.equal(total, 1_000_000);
  console.log(`semaforo excel_v4 en 10^6 perfiles: ${JSON.stringify(conteoSemaforo)}`);
});
